import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { categoryName, getQuestionPool, getQuestions } from '@/utils/testEngine';
import type { Question } from '@/types/models';
import categoriesData from '@/data/categories.json';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DAILY_MIN_ANSWERS, DAILY_BONUS_XP } from '@/utils/dailyActivity';
import { useToday } from '@/hooks/useToday';
import { theme } from '@/constants/theme';
import { PRACTICE_COMPLETION_XP, PRACTICE_TARGET_XP, GUIDED_COMPLETION_XP_PER_QUESTION, GUIDED_ACCURACY_XP_PER_CORRECT, performanceStars } from '@/utils/practiceRewards';
import { performanceKey } from '@/utils/quickPlayPerformance';
import {
  getQuickPlayLevel,
  legacyQuickPlayLevels,
  nextQuickPlayLevel,
  questionsForReplay,
  quickPlayLevels,
} from '@/utils/quickPlayPath';

type PendingStart = {
  levelId?: string;
  questions?: Question[];
};

const knowledgeAreaNames: Record<string, string> = {
  road_signs: 'Road signs, signals & markings',
  road_rules: 'Rules of the road',
  vehicle_controls: 'Vehicle controls',
};

export default function PracticeScreen() {
  const router = useRouter();
  const { category: requestedCategory, daily, replay } = useLocalSearchParams<{ category?: string; daily?: string; replay?: string }>();
  const selectedVehicle = useAppStore((state) => state.selectedVehicleType);
  const currentTest = useAppStore((state) => state.currentTest);
  const history = useAppStore((state) => state.testHistory);
  const lastRewardedDay = useAppStore((state) => state.gamification.lastActiveDate);
  const completedLevels = useAppStore((state) => state.completedQuickPlayLevels);
  const performance = useAppStore((state) => state.quickPlayPerformance);
  const activity = useAppStore((state) => state.dailyLearningActivity);
  const today = useToday();
  const dailyCompleted = lastRewardedDay === today;
  const startTest = useAppStore((state) => state.startTest);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [pendingStart, setPendingStart] = useState<PendingStart | null>(null);
  const [showCompletedLevels, setShowCompletedLevels] = useState(false);

  const dailyMode = daily === '1';
  const topicMode = !dailyMode && typeof requestedCategory === 'string' &&
    requestedCategory !== 'all' && categoriesData.categories.some((item) => item.id === requestedCategory);
  const freeCategory = topicMode ? requestedCategory! : 'all';
  const available = getQuestionPool(freeCategory).length;
  const topicQuestionCount = Math.min(10, available);
  const nextLevel = nextQuickPlayLevel(completedLevels);
  const nextLevelNumber = nextLevel ? quickPlayLevels.indexOf(nextLevel) + 1 : null;
  const completedPathLevels = quickPlayLevels.filter((level) => completedLevels.includes(level.id));
  const completedLegacyLevels = legacyQuickPlayLevels.filter((level) => completedLevels.includes(level.id));
  const replayLevel = quickPlayLevels.find(level => level.id === replay && completedLevels.includes(level.id));

  const launch = (levelId?: string, questionsOverride?: Question[]) => {
    const level = getQuickPlayLevel(levelId);
    const questions = questionsOverride ??
      (level ? questionsForReplay(level, history) : getQuestions(freeCategory, dailyMode ? DAILY_MIN_ANSWERS : topicQuestionCount));
    if (!questions.length) return;
    const id = startTest(level?.category ?? freeCategory, questions, selectedVehicle, level?.id);
    setConfirmReplace(false);
    setPendingStart(null);
    router.push({ pathname: '/test/[id]', params: { id } });
  };

  const requestStart = (levelId?: string, questions?: Question[]) => {
    setPendingStart({ levelId, questions });
    if (currentTest) setConfirmReplace(true);
    else launch(levelId, questions);
  };

  const replacementPrompt = <Card>
    <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={styles.label}>Replace saved practice?</Text>
    <Text style={styles.body}>Starting a new set discards the answers in your unfinished practice.</Text>
    <Button title="Discard unfinished practice and start" onPress={() => launch(pendingStart?.levelId, pendingStart?.questions)} />
    <Button title="Keep saved practice" variant="outline" onPress={() => { setConfirmReplace(false); setPendingStart(null); }} style={styles.spaced} />
  </Card>;

  return (
    <Screen scroll edges={['top', 'left', 'right']}>
      <Text accessibilityRole="header" style={styles.title}>Practice</Text>

      {dailyMode && <Card>
        <SectionHeading title="Daily Quick Play" icon="daily-check-in" />
        <Text style={styles.body}>
          {dailyCompleted ? 'Your daily bonus is claimed. Keep learning or replay for revision.'
            : `${activity.date === today ? activity.questionCount : 0}/${DAILY_MIN_ANSWERS} questions from first-time level completions today. Reach ${DAILY_MIN_ANSWERS} for +${DAILY_BONUS_XP} XP, once per local day.`}
        </Text>
        <Text style={styles.body}>Continue the guided path below. Replay and free topic practice do not add daily credit.</Text>
      </Card>}

      {topicMode && <Card>
        <SectionHeading title={`Topic practice · ${categoryName(freeCategory)}`} icon="quick-play" />
        <Text style={styles.body}>
          A short free-practice set from this topic. It uses your saved vehicle objective and does not change guided-path progress.
        </Text>
        <Text style={styles.body}>
          {topicQuestionCount} {topicQuestionCount === 1 ? 'question' : 'questions'} available for this set. Every set keeps the same 30-minute deadline, including time away.
        </Text>
        <Button
          title={currentTest ? 'Start a new practice set' : `Start ${categoryName(freeCategory)} practice`}
          disabled={!available}
          onPress={() => requestStart()}
        />
        {confirmReplace && !pendingStart?.levelId && replacementPrompt}
      </Card>}

      {currentTest && (
        <Card>
          <Text style={styles.label}>Continue your saved practice</Text>
          <Text style={styles.body}>
            {categoryName(currentTest.category)}: {currentTest.answers.filter((answer) => answer !== null).length} of {currentTest.questions.length} answered. {currentTest.expiresAt === null ? 'No countdown: continue at your pace.' : 'Your saved deadline continues while you are away.'}
          </Text>
          <Button title="Resume practice" onPress={() => router.push({ pathname: '/test/[id]', params: { id: currentTest.id } })} />
        </Card>
      )}

      {replayLevel && <Card>
        <SectionHeading title={`Replay: ${replayLevel.title}`} icon="quick-play" />
        <Text style={styles.body}>{replayLevel.objective} Replay earns no XP or daily credit.</Text>
        <Button title="Replay this level" onPress={() => requestStart(replayLevel.id)} />
      </Card>}

      {!topicMode && <Card>
        <SectionHeading title="Guided Quick Play" icon="learn" />
        <Text style={styles.body}>
          Follow a short, curated foundation path. Complete and submit every question to advance; your score guides revision, not access.
        </Text>
        <Text style={styles.body}>Road knowledge and refreshers for learners and experienced drivers. New guided levels have no countdown.</Text>
        <Text style={styles.body}>
          {completedPathLevels.length}/{quickPlayLevels.length} foundation levels completed. All learning topics remain open in Learn.
        </Text>
        {nextLevel ? <>
          <Text style={styles.stage}>{nextLevel.stage}</Text>
          <Text style={styles.label}>Level {nextLevelNumber}: {nextLevel.title}</Text>
          <Text style={styles.body}>{nextLevel.description}</Text>
          <Text style={styles.body}>Focus: {nextLevel.objective}</Text>
          <Text style={styles.body}>
            {nextLevel.knowledgeAreas?.map((area) => knowledgeAreaNames[area] ?? area).join(' · ')}
            {' · '}{nextLevel.count} {nextLevel.count === 1 ? 'question' : 'questions'}
          </Text>
          {nextLevel.revisitsEarlierQuestions && <Text style={styles.body}>This level intentionally revisits earlier questions for reinforcement.</Text>}
          <Text style={styles.body}>First completion: {nextLevel.count * GUIDED_COMPLETION_XP_PER_QUESTION}–{nextLevel.count * (GUIDED_COMPLETION_XP_PER_QUESTION + GUIDED_ACCURACY_XP_PER_CORRECT)} XP, based on accuracy. Replay: no additional XP.</Text>
          <Button title={`Start guided level ${nextLevelNumber}`} onPress={() => requestStart(nextLevel.id)} />
          {quickPlayLevels.filter(level => !completedLevels.includes(level.id) && level.id !== nextLevel.id).map(level => (
            <Text key={level.id} style={styles.body}>Level {level.order}: {level.title} · Locked until the preceding level is completed</Text>
          ))}
        </> : <>
          <Text style={styles.label}>Foundation path complete</Text>
          <Text style={styles.body}>
            These five introductory levels are the current curated path. Additional stages will be added when reviewed rules and vehicle-controls content can support meaningful mixed learning.
          </Text>
          <Button title="Explore all learning topics" variant="outline" onPress={() => router.push('/(tabs)/study')} />
        </>}
        <Text style={styles.body}>Levels are organised by learning purpose, not by question count as a measure of difficulty. The current published bank is not balanced across knowledge areas.</Text>

        {completedPathLevels.length > 0 && <>
          <Text style={styles.body}>
            Replays earn no XP or daily credit. Improve your personal best and stars, or revisit earlier mistakes.
          </Text>
          <Button
            title={showCompletedLevels ? 'Hide completed levels' : 'Review completed levels'}
            variant="outline"
            onPress={() => setShowCompletedLevels((value) => !value)}
          />
          {showCompletedLevels && completedPathLevels.map((level) => {
            const record = performance[performanceKey(level.id, level.contentVersion)];
            return <View key={level.id}>
              {record && <>
                <Text style={styles.body}>{level.title}: personal best {record.bestResult.score}% · {performanceStars(record.bestResult.score)} of 3 stars · {record.attemptIds.length} recorded completions</Text>
                <Button title={`Review latest: ${level.title}`} variant="outline" onPress={() => router.push({ pathname: '/test/results', params: { id: record.latestResult.id } })} />
              </>}
              <Button
              title={`Replay level ${quickPlayLevels.indexOf(level) + 1}: ${level.title}`}
              variant="outline"
              style={styles.spaced}
              onPress={() => requestStart(level.id)}
            />
            </View>;
          })}
        </>}

        {completedLegacyLevels.length > 0 && <View style={styles.legacyNotice}>
          <Text style={styles.label}>Earlier review progress retained</Text>
          <Text style={styles.body}>Completions from the former extended-review sets remain saved but do not count as curated foundation levels.</Text>
          {completedLegacyLevels.map((level) => {
            const questions = questionsForReplay(level, history);
            return questions.length ? (
              <Button
                key={level.id}
                title={`Replay earlier ${level.count}-question review`}
                variant="outline"
                style={styles.spaced}
                onPress={() => requestStart(level.id, questions)}
              />
            ) : (
              <Text key={level.id} style={styles.body}>
                The {level.count}-question completion is retained; its original question snapshot is no longer available for an exact replay.
              </Text>
            );
          })}
        </View>}
        {confirmReplace && pendingStart?.levelId && replacementPrompt}
      </Card>}

      <Text style={styles.body}>
        Guided first-completion XP: {GUIDED_COMPLETION_XP_PER_QUESTION} per question plus {GUIDED_ACCURACY_XP_PER_CORRECT} per correct answer. Free topic practice retains {PRACTICE_COMPLETION_XP}/{PRACTICE_TARGET_XP} XP by the 80% practice target. These are educational indicators, not official exam pass rules. Empty or incomplete submissions earn no completion XP or stars.
      </Text>

      <Card>
        <SectionHeading title="Test — Mock Examination" icon="mock-test" />
        <Text style={styles.body}>Choose your target code and a complete examination. Exams are available independently of Quick Play progress and earn no rewards.</Text>
        <Button title="Open mock examinations" onPress={() => router.push('/exams')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  stage: { fontSize: 13, fontWeight: '700', color: theme.colors.primary, textTransform: 'uppercase', marginBottom: 4 },
  body: { fontSize: 15, color: theme.colors.muted, lineHeight: 23, marginBottom: 8 },
  label: { fontSize: 16, fontWeight: '600', color: theme.colors.text, marginBottom: 8 },
  spaced: { marginTop: 8 },
  legacyNotice: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.colors.border, paddingTop: theme.spacing.md, marginTop: theme.spacing.md },
});
