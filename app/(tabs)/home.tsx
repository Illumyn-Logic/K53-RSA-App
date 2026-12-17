import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { categoryName } from '@/utils/testEngine';
import { useToday } from '@/hooks/useToday';
import { getLearnerRoute, getLearningPath } from '@/utils/learningPath';
import { DAILY_BONUS_XP, DAILY_MIN_ANSWERS } from '@/utils/dailyActivity';
import { calendarDayDifference } from '@/utils/dates';
import { theme } from '@/constants/theme';
import { nextQuickPlayLevel } from '@/utils/quickPlayPath';
import { practiceQuestionReview } from '@/utils/practiceReview';

export default function HomeScreen() {
  const router = useRouter();
  const history = useAppStore((state) => state.testHistory);
  const game = useAppStore((state) => state.gamification);
  const current = useAppStore((state) => state.currentTest);
  const vehicle = useAppStore((state) => state.selectedVehicleType);
  const completedLevels = useAppStore((state) => state.completedQuickPlayLevels);
  const activity = useAppStore((state) => state.dailyLearningActivity);
  const nextLevel = nextQuickPlayLevel(completedLevels);
  const review = practiceQuestionReview(history);
  const needsRevision = review.filter(question => !question.latestCorrect);
  const corrected = review.filter(question => question.previouslyIncorrect && question.latestCorrect);
  const route = getLearnerRoute(vehicle);
  const { nextTopic } = getLearningPath(history);
  const today = useToday();
  const completed = game.lastActiveDate === today;
  const answered = current?.answers.filter((a) => a !== null).length ?? 0;
  const streak = game.lastActiveDate && calendarDayDifference(today, game.lastActiveDate) <= 1 ? game.streak : 0;
  const hour = new Date().getHours();
  return <Screen scroll edges={['top', 'left', 'right']}>
    <Text style={styles.brand}>K53 RSA</Text>
    <Text accessibilityRole="header" style={styles.title}>{hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}</Text>
    <Text style={styles.body}>Build your road knowledge. Keep learning at your own pace.</Text>
    <Text style={styles.body}>{route.label} · Learner {route.learnerCode}</Text>
    <Card>
      <SectionHeading title="Keep your road knowledge growing" icon="quick-play" />
      <Text style={styles.body}>Short learning and refresher activities for learners and experienced drivers.</Text>
      <Text style={styles.body}>{nextLevel ? `${nextLevel.stage}: ${nextLevel.title}` : 'Current foundation complete. Revisit levels to refresh your knowledge.'}</Text>
      <Button title="Continue Quick Play" onPress={() => router.push('/(tabs)/practice')} />
      {needsRevision.length > 0 && <>
        <Text style={styles.body}>{needsRevision.length} answered questions need revision in retained practice history.</Text>
        <Button title="Review recent mistakes" variant="outline" onPress={() => router.push({ pathname: '/test/results', params: { id: needsRevision[needsRevision.length - 1].latestAttemptId, mistakes: '1' } })} />
      </>}
      {corrected.length > 0 && <Text style={styles.body}>{corrected.length} earlier mistakes answered correctly on the latest try in retained history.</Text>}
    </Card>
    <Card>
      <SectionHeading title="Daily Quick Play" icon="daily-check-in" />
      <Text style={styles.body}>{completed ? 'Daily bonus already claimed today. You can keep practising.' : `${activity.date === today ? activity.questionCount : 0}/${DAILY_MIN_ANSWERS} questions from first-time guided completions today. Reach ${DAILY_MIN_ANSWERS} to earn +${DAILY_BONUS_XP} daily XP.`}</Text>
      <Text style={styles.body}>Replays and free practice do not count towards the daily bonus.</Text>
      {!nextLevel && <Text style={styles.body}>All current levels are complete. New reviewed levels are needed for further daily credit; replay remains open.</Text>}
      <Button title={completed ? 'Practise again' : 'Start daily Quick Play'} onPress={() => router.push({ pathname: '/(tabs)/practice', params: { category: 'all', daily: '1' } })} />
    </Card>
    {current ? <Card>
      <SectionHeading title="Continue your practice" icon="continue" />
      <Text style={styles.body}>{categoryName(current.category)} · {answered}/{current.questions.length} answered. {current.expiresAt === null ? 'Continue at your pace, without a countdown.' : 'Your original timer continues.'}</Text>
      <Button title="Resume saved practice" onPress={() => router.push({ pathname: '/test/[id]', params: { id: current.id } })} />
    </Card> : nextTopic && <Card>
      <SectionHeading title="Continue learning" icon="learn" />
      <Text style={styles.body}>Recommended next: {nextTopic.name}</Text>
      <Button title={`Learn ${nextTopic.name}`} variant="outline" onPress={() => router.push({ pathname: '/study/[id]', params: { id: nextTopic.id } })} />
    </Card>}
    <View style={styles.pathways}>
      <Card style={styles.pathway}>
        <SectionHeading title="Learners" icon="learners" />
        <Text style={styles.body}>Learn the foundations and practise your knowledge.</Text>
        <Button title="Open your study path" variant="outline" onPress={() => router.push('/(tabs)/study')} />
        <Button title="Explore guided Quick Play" variant="outline" onPress={() => router.push('/(tabs)/practice')} style={styles.space} />
      </Card>
      <Card style={styles.pathway}>
        <SectionHeading title="Drivers Preview" icon="drivers" />
        <Text style={styles.body}>Practical driver learning · Coming soon</Text>
        <Button title="Explore Driver Preview" variant="outline" onPress={() => router.push('/drivers-preview')} />
      </Card>
    </View>
    <Card>
      <SectionHeading title="Learning activity" icon="xp" />
      <Text style={styles.body}>{game.xp} XP · XP level {Math.floor(game.xp / 250) + 1} · {streak} day streak</Text>
      <ProgressBar progress={(game.xp % 250) / 250} />
      <Text style={styles.body}>{250 - game.xp % 250} XP to the next level. {game.badges.length} earned badges.</Text>
      <Button title="View progress" variant="outline" onPress={() => router.push('/(tabs)/progress')} />
      <Button title="View achievements" variant="outline" onPress={() => router.push('/(tabs)/profile')} style={styles.space} />
    </Card>
    <SectionHeading title="Recent practice" icon="results" />
    {history.length === 0 && <Text style={styles.body}>Your completed Quick Play sets will appear here.</Text>}
    {history.slice(0, 1).map((result) => <Card key={result.id}>
      <Text style={styles.body}>{categoryName(result.category)} · {result.score}% · {new Date(result.date).toLocaleDateString()}</Text>
      <Button title="Review answers" variant="outline" onPress={() => router.push({ pathname: '/test/results', params: { id: result.id } })} />
    </Card>)}
  </Screen>;
}
const styles = StyleSheet.create({
  brand: { color: theme.colors.primary, fontSize: 14, fontWeight: '700' },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  body: { fontSize: 15, lineHeight: 23, color: theme.colors.muted, marginBottom: 12 },
  pathways: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  pathway: { flexGrow: 1, flexBasis: 240 },
  space: { marginTop: 10 },
});
