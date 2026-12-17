import { useCallback, useState, type ReactNode } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuestionCard, type ChoiceQuestion } from '@/components/ui/QuestionCard';
import type { Question } from '@/types/models';
import { remainingSeconds } from '@/utils/testEngine';
import { theme } from '@/constants/theme';

type Props = {
  mode: 'practice' | 'demo' | 'mock';
  questions: (Question | ChoiceQuestion)[];
  answers: (number | null)[];
  index: number;
  expiresAt: number | null;
  onAnswer: (index: number, answer: number) => void;
  onNavigate: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
  illustrations?: ReactNode;
  notice?: ReactNode;
};

export function AssessmentRunner({ mode, questions, answers, index, expiresAt, onAnswer, onNavigate, onSubmit, onExit, illustrations, notice }: Props) {
  const [timeLeft, setTimeLeft] = useState(() => remainingSeconds(expiresAt));
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [review, setReview] = useState(false);
  useFocusEffect(useCallback(() => {
    if (expiresAt === null) return;
    const tick = () => {
      const remaining = remainingSeconds(expiresAt);
      setTimeLeft(remaining);
      if (!remaining) onSubmit();
    };
    tick();
    const timer = setInterval(tick, 1000);
    const subscription = AppState.addEventListener('change', state => { if (state === 'active') tick(); });
    return () => { clearInterval(timer); subscription.remove(); };
  }, [expiresAt, onSubmit]));
  const answered = answers.filter(a => a !== null).length;
  const unanswered = questions.length - answered;
  const exam = mode !== 'practice';
  const title = mode === 'practice' ? 'Submit practice' : mode === 'demo' ? 'Finish demonstration' : 'Submit examination';
  return <Screen scroll>
    {notice}
    <View style={styles.header}>
      <Text style={styles.counter}>Question {index + 1} / {questions.length}</Text>
      {expiresAt === null ? <Text style={styles.counter}>{mode === 'demo' ? 'Untimed demonstration' : 'At your pace'}</Text> :
        <Text style={[styles.timer, timeLeft < 60 && styles.urgent]} accessibilityLabel={`${timeLeft} seconds remaining`}>
          {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
        </Text>}
    </View>
    <ProgressBar progress={answered / questions.length} height={6} />
    <Text style={styles.body}>{answered} answered. {exam ? 'You can change answers before submission. Answers and explanations appear after submission.' : 'Answers lock after feedback is shown.'}</Text>
    {exam && <>
      <Button title={review ? 'Return to question' : 'Review answer status'} variant="outline" onPress={() => setReview(value => !value)} />
      {review && <View style={styles.grid}>
        {questions.map((q, i) => <Button key={q.id}
          title={`${i + 1}: ${answers[i] === null ? 'Unanswered' : 'Answered'}`}
          variant={i === index ? 'primary' : 'outline'}
          style={styles.status}
          onPress={() => { onNavigate(i); setReview(false); setConfirmSubmit(false); }} />)}
      </View>}
    </>}
    {!review && <QuestionCard question={questions[index]} selectedAnswer={answers[index]}
      onSelect={answer => onAnswer(index, answer)} showExplanation={!exam && answers[index] !== null} illustrations={illustrations} />}
    <View style={styles.navigation}>
      <Button title="Previous" variant="outline" disabled={index === 0} style={styles.flex} onPress={() => { onNavigate(index - 1); setConfirmSubmit(false); }} />
      {index < questions.length - 1 && <Button title="Next" style={styles.flex} onPress={() => { onNavigate(index + 1); setConfirmSubmit(false); }} />}
    </View>
    {confirmSubmit ? <View style={styles.confirm}>
      <Text style={styles.body}>{unanswered} unanswered questions will count as incorrect. {exam ? 'Submission finalizes this attempt.' : ''}</Text>
      <Button title={unanswered ? 'Submit with unanswered questions' : 'Confirm examination submission'} onPress={onSubmit} />
      <Button title={exam ? 'Continue examination' : 'Keep practicing'} variant="outline" onPress={() => setConfirmSubmit(false)} />
    </View> : <Button title={title} onPress={() => unanswered || mode === 'mock' ? setConfirmSubmit(true) : onSubmit()} />}
    <Button title={mode === 'demo' ? 'Exit demonstration' : 'Save and exit'} variant="outline" onPress={onExit} />
  </Screen>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  counter: { fontSize: 16, fontWeight: '600', flexShrink: 1, color: theme.colors.text },
  timer: { fontSize: 18, fontWeight: '700', color: theme.colors.primary },
  urgent: { color: '#b91c1c' }, body: { fontSize: 14, lineHeight: 21, color: theme.colors.muted },
  navigation: { flexDirection: 'row', gap: 12 }, flex: { flex: 1 },
  confirm: { gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#fef3c7' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 12 }, status: { flexBasis: 136, flexGrow: 1 },
});
