import { useCallback, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuestionCard } from '@/components/ui/QuestionCard';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { remainingSeconds } from '@/utils/testEngine';

export default function TestScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const test = useAppStore((state) => state.currentTest);
  const answerQuestion = useAppStore((state) => state.answerQuestion);
  const setQuestionIndex = useAppStore((state) => state.setQuestionIndex);
  const submitTest = useAppStore((state) => state.submitTest);
  const savedResult = useAppStore((state) => state.testHistory.find((result) => result.id === id));
  const active = test?.id === id ? test : null;
  const expiresAt = active?.expiresAt;
  const [timeLeft, setTimeLeft] = useState(() => expiresAt ? remainingSeconds(expiresAt) : 0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const finish = useCallback(() => {
    const result = submitTest(id);
    if (result) router.replace({ pathname: '/test/results', params: { id: result.id } });
  }, [id, router, submitTest]);

  useFocusEffect(useCallback(() => {
    if (!expiresAt) return;
    const tick = () => {
      const remaining = remainingSeconds(expiresAt);
      setTimeLeft(remaining);
      if (remaining === 0) finish();
    };
    tick();
    const timer = setInterval(tick, 1000);
    const subscription = AppState.addEventListener('change', (state) => { if (state === 'active') tick(); });
    return () => { clearInterval(timer); subscription.remove(); };
  }, [expiresAt, finish]));

  if (!active) {
    return (
      <Screen scroll>
        <Text style={styles.title}>{savedResult ? 'Practice already submitted' : 'Practice session unavailable'}</Text>
        <Text style={styles.body}>Open a saved result or start a new practice set.</Text>
        {savedResult && <Button title="View result" onPress={() => router.replace({ pathname: '/test/results', params: { id: savedResult.id } })} />}
        <Button title="Go to practice" onPress={() => router.replace('/(tabs)/practice')} />
      </Screen>
    );
  }
  const index = active.currentIndex;
  const question = active.questions[index];
  const answer = active.answers[index];
  const answered = active.answers.filter((a) => a !== null).length;
  const unanswered = active.questions.length - answered;
  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={styles.counter}>Question {index + 1} / {active.questions.length}</Text>
        <Text style={[styles.timer, timeLeft < 60 && styles.urgent]} accessibilityLabel={timeLeft + ' seconds remaining'}>
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
        </Text>
      </View>
      <ProgressBar progress={answered / active.questions.length} height={6} />
      <Text style={styles.body}>{answered} answered. Answers lock after feedback is shown.</Text>
      <QuestionCard question={question} selectedAnswer={answer} onSelect={(value) => answerQuestion(index, value)} showExplanation={answer !== null} />
      <View style={styles.navigation}>
        <Button title="Previous" variant="outline" disabled={index === 0} onPress={() => { setQuestionIndex(index - 1); setConfirmSubmit(false); }} style={styles.flex} />
        {index < active.questions.length - 1 && <Button title="Next" onPress={() => { setQuestionIndex(index + 1); setConfirmSubmit(false); }} style={styles.flex} />}
      </View>
      {confirmSubmit ? (
        <View style={styles.confirm}>
          <Text style={styles.body}>{unanswered} unanswered questions will count as incorrect.</Text>
          <Button title="Submit with unanswered questions" onPress={finish} />
          <Button title="Keep practicing" variant="outline" onPress={() => setConfirmSubmit(false)} />
        </View>
      ) : (
        <Button title="Submit practice" onPress={() => unanswered ? setConfirmSubmit(true) : finish()} />
      )}
      <Button title="Save and exit" variant="outline" onPress={() => router.replace('/(tabs)/practice')} />
    </Screen>
  );
}
const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { fontSize: 24, fontWeight: '700' },
  counter: { fontSize: 16, fontWeight: '600', flex: 1 },
  timer: { fontSize: 18, fontWeight: '700', color: '#1d4ed8' },
  urgent: { color: '#b91c1c' },
  body: { fontSize: 14, lineHeight: 21, color: '#475569' },
  navigation: { flexDirection: 'row', gap: 12 },
  flex: { flex: 1 },
  confirm: { gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#fef3c7' },
});
