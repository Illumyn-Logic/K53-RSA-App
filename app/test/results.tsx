import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { useAppStore } from '@/store/useAppStore';
import { categoryName, PRACTICE_TARGET } from '@/utils/testEngine';
import { QuestionIllustration } from '@/components/study/QuestionIllustration';
import { getQuickPlayLevel } from '@/utils/quickPlayPath';
import { insightsForLevel } from '@/utils/learningContent';
import { localDateKey } from '@/utils/dates';
import { performanceKey } from '@/utils/quickPlayPerformance';
import { performanceStars } from '@/utils/practiceRewards';

export default function ResultsScreen() {
  const router = useRouter();
  const { id, mistakes } = useLocalSearchParams<{ id?: string; mistakes?: string }>();
  const [incorrectOnly, setIncorrectOnly] = useState(mistakes === '1');
  const [earlierMistakes, setEarlierMistakes] = useState(false);
  const performance = useAppStore((state) => state.quickPlayPerformance);
  const result = useAppStore((state) => state.testHistory.find((item) => item.id === id)) ??
    Object.values(performance).flatMap(level => [level.firstResult, level.latestResult, level.bestResult]).find(item => item.id === id);
  if (!result) {
    return (
      <Screen scroll>
        <Text style={styles.title}>Result unavailable</Text>
        <Text>This result may have been cleared or belongs to another device.</Text>
        <Button title="View progress" onPress={() => router.replace('/(tabs)/progress')} />
        <Button title="Go to practice" onPress={() => router.replace('/(tabs)/practice')} variant="outline" />
      </Screen>
    );
  }
  const reachedTarget = result.score >= PRACTICE_TARGET;
  const guidedLevel = getQuickPlayLevel(result.guidedLevelId);
  const completed = result.answers?.length === result.totalQuestions && result.answers.every(answer => answer !== null);
  const levelPerformance = result.guidedLevelId ? performance[performanceKey(result.guidedLevelId, result.guidedLevelSnapshot?.contentVersion)] : undefined;
  const recordedMistakes = Object.values(levelPerformance?.questions ?? {}).filter(question => question.firstMistake);
  const insights = completed && guidedLevel ? insightsForLevel(guidedLevel.insightIds ?? [], result.vehicleType, localDateKey()) : [];
  return (
    <Screen scroll>
      <Text style={styles.title}>{categoryName(result.category)}</Text>
      <Text style={styles.score}>{result.score}%</Text>
      <Text style={[styles.message, { color: reachedTarget ? '#166534' : '#92400e' }]}>
        {reachedTarget ? 'Practice target reached!' : 'Keep practicing to reach your target.'}
      </Text>
      <Text style={styles.body}>Your learning target is {PRACTICE_TARGET}%. Official tests use their own section requirements.</Text>
      {(guidedLevel || result.guidedLevelSnapshot) && <Card>
        <Text style={styles.title}>{result.guidedLevelSnapshot?.title ?? guidedLevel?.title}</Text>
        {result.guidedLevelSnapshot && <Text style={styles.body}>Content version {result.guidedLevelSnapshot.contentVersion} · {result.guidedLevelSnapshot.objective}</Text>}
        {completed && levelPerformance && <>
          <Text style={styles.body}>This completion: {performanceStars(result.score)} of 3 stars. Personal best: {levelPerformance.bestResult.score}% · {performanceStars(levelPerformance.bestResult.score)} of 3 stars.</Text>
          <Text style={styles.body}>{levelPerformance.attemptIds.length} recorded completions. Replays improve performance without extra XP or daily credit.</Text>
        </>}
        <Text style={styles.body}>{completed ? 'Guided set complete. Return to Quick Play for your next step, and use the answers below for revision.' : 'This guided set has unanswered questions. Retry it in Quick Play to complete the level.'}</Text>
      </Card>}
      <View style={styles.stats}>
        <Card style={styles.stat}><Text style={styles.value}>{result.correctAnswers}</Text><Text>Correct</Text></Card>
        <Card style={styles.stat}><Text style={styles.value}>{result.totalQuestions - result.correctAnswers}</Text><Text>Incorrect</Text></Card>
        <Card style={styles.stat}><Text style={styles.value}>{result.durationSeconds === undefined ? '-' : Math.floor(result.durationSeconds / 60) + ':' + String(result.durationSeconds % 60).padStart(2, '0')}</Text><Text>Time</Text></Card>
      </View>
      <Text style={styles.title}>Topics to review</Text>
      {result.weakAreas?.length ? result.weakAreas.map((area) => (
        <Button key={area} title={categoryName(area)} variant="outline" onPress={() => router.push({ pathname: '/study/[id]', params: { id: area } })} />
      )) : <Text style={styles.body}>All answers were correct in this set.</Text>}
      <Button title={guidedLevel ? 'Continue Quick Play' : 'Practice again'} onPress={() => router.replace('/(tabs)/practice')} />
      {guidedLevel && completed && !guidedLevel.legacy && <Button title="Replay level" variant="outline"
        onPress={() => router.replace({ pathname: '/(tabs)/practice', params: { replay: guidedLevel.id } })} />}
      <Button title="Back to progress" variant="outline" onPress={() => router.replace('/(tabs)/progress')} />
      <Text style={styles.title}>Review your answers</Text>
      {result.questions && <Button
        title={incorrectOnly ? 'Show all answers' : 'Review incorrect answers'}
        variant="outline"
        onPress={() => setIncorrectOnly(value => !value)}
      />}
      {incorrectOnly && result.correctAnswers === result.totalQuestions && <Text style={styles.body}>No incorrect answers in this set.</Text>}
      {result.questions && result.answers ? result.questions.map((question, index) => {
        const answer = result.answers?.[index] ?? null;
        const correct = answer === question.correctAnswer;
        if (incorrectOnly && correct) return null;
        return (
          <Card key={question.id}>
            <Text style={styles.question}>{index + 1}. {question.question}</Text>
            <QuestionIllustration signId={question.signId} questionId={question.id} />
            <Text style={{ color: correct ? '#166534' : '#991b1b' }}>Your answer: {answer === null ? 'Unanswered' : question.options[answer]}</Text>
            <Text style={styles.answer}>Correct answer: {question.options[question.correctAnswer]}</Text>
            <Text style={styles.body}>{question.explanation}</Text>
            {levelPerformance?.questions[question.id]?.firstMistake && <Text style={styles.body}>
              {levelPerformance.questions[question.id].latestCorrect ? 'An earlier mistake was answered correctly on your latest completion.' : 'Your latest completion still needs revision on this question.'}
            </Text>}
          </Card>
        );
      }) : <Text style={styles.body}>Answer review is available for practice completed with this version.</Text>}
      {recordedMistakes.length > 0 && <>
        <Button title={earlierMistakes ? 'Hide earlier mistakes' : 'Review earlier mistakes in this level'} variant="outline" onPress={() => setEarlierMistakes(value => !value)} />
        {earlierMistakes && recordedMistakes.map(record => {
          const mistake = record.firstMistake!;
          return <Card key={record.question.id}>
            <Text style={styles.question}>{mistake.question.question}</Text>
            <Text style={styles.body}>First recorded mistake: {new Date(mistake.date).toLocaleDateString()}</Text>
            <Text style={styles.body}>Earlier answer: {mistake.question.options[mistake.selectedAnswer]}</Text>
            <Text style={styles.answer}>Correct answer: {mistake.question.options[mistake.question.correctAnswer]}</Text>
            <Text style={styles.body}>{mistake.question.explanation}</Text>
            <Text style={styles.body}>{record.latestCorrect ? 'Answered correctly on your latest completion.' : 'Still needs revision on your latest completion.'}</Text>
          </Card>;
        })}
      </>}
      {insights.map(insight => <Card key={`${insight.id}:${insight.contentVersion}`}>
        <Text accessibilityRole="header" style={styles.title}>{insight.title}</Text>
        <Text style={styles.body}>{insight.body}</Text>
        <Text style={styles.body}>Reviewed {insight.evidence.reviewedOn}. Sources: {insight.evidence.sourceReferences.join('; ')}</Text>
      </Card>)}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  score: { fontSize: 48, fontWeight: '800', textAlign: 'center' },
  message: { fontSize: 18, textAlign: 'center', fontWeight: '600' },
  body: { fontSize: 14, lineHeight: 21, color: '#475569' },
  stats: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  stat: { flexGrow: 1, alignItems: 'center' },
  value: { fontSize: 22, fontWeight: '700' },
  question: { fontSize: 16, lineHeight: 23, fontWeight: '600', marginBottom: 12 },
  answer: { marginVertical: 8, fontWeight: '600', color: '#166534' },
});
