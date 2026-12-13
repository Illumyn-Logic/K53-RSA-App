import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { useAppStore } from '@/store/useAppStore';
import { categoryName, PRACTICE_TARGET } from '@/utils/testEngine';
import { QuestionIllustration } from '@/components/study/QuestionIllustration';

export default function ResultsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const result = useAppStore((state) => state.testHistory.find((item) => item.id === id));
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
  return (
    <Screen scroll>
      <Text style={styles.title}>{categoryName(result.category)}</Text>
      <Text style={styles.score}>{result.score}%</Text>
      <Text style={[styles.message, { color: reachedTarget ? '#166534' : '#92400e' }]}>
        {reachedTarget ? 'Practice target reached!' : 'Keep practicing to reach your target.'}
      </Text>
      <Text style={styles.body}>Your learning target is {PRACTICE_TARGET}%. Official tests use their own section requirements.</Text>
      <View style={styles.stats}>
        <Card style={styles.stat}><Text style={styles.value}>{result.correctAnswers}</Text><Text>Correct</Text></Card>
        <Card style={styles.stat}><Text style={styles.value}>{result.totalQuestions - result.correctAnswers}</Text><Text>Incorrect</Text></Card>
        <Card style={styles.stat}><Text style={styles.value}>{result.durationSeconds === undefined ? '-' : Math.floor(result.durationSeconds / 60) + ':' + String(result.durationSeconds % 60).padStart(2, '0')}</Text><Text>Time</Text></Card>
      </View>
      <Text style={styles.title}>Topics to review</Text>
      {result.weakAreas?.length ? result.weakAreas.map((area) => (
        <Button key={area} title={categoryName(area)} variant="outline" onPress={() => router.push({ pathname: '/study/[id]', params: { id: area } })} />
      )) : <Text style={styles.body}>All answers were correct in this set.</Text>}
      <Button title="Practice again" onPress={() => router.replace('/(tabs)/practice')} />
      <Button title="Back to progress" variant="outline" onPress={() => router.replace('/(tabs)/progress')} />
      <Text style={styles.title}>Review your answers</Text>
      {result.questions && result.answers ? result.questions.map((question, index) => {
        const answer = result.answers?.[index] ?? null;
        const correct = answer === question.correctAnswer;
        return (
          <Card key={question.id}>
            <Text style={styles.question}>{index + 1}. {question.question}</Text>
            <QuestionIllustration signId={question.signId} questionId={question.id} />
            <Text style={{ color: correct ? '#166534' : '#991b1b' }}>Your answer: {answer === null ? 'Unanswered' : question.options[answer]}</Text>
            <Text style={styles.answer}>Correct answer: {question.options[question.correctAnswer]}</Text>
            <Text style={styles.body}>{question.explanation}</Text>
          </Card>
        );
      }) : <Text style={styles.body}>Answer review is available for practice completed with this version.</Text>}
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
