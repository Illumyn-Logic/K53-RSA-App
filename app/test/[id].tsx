import { useCallback } from 'react';
import { Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { AssessmentRunner } from '@/components/assessment/AssessmentRunner';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';

export default function TestScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const test = useAppStore(state => state.currentTest);
  const answerQuestion = useAppStore(state => state.answerQuestion);
  const navigate = useAppStore(state => state.setQuestionIndex);
  const submit = useAppStore(state => state.submitTest);
  const savedResult = useAppStore(state => state.testHistory.find(result => result.id === id));
  const active = test?.id === id ? test : null;
  const finish = useCallback(() => {
    const result = submit(id);
    if (result) router.replace({ pathname: '/test/results', params: { id: result.id } });
  }, [id, router, submit]);
  if (!active) return <Screen scroll>
    <Text accessibilityRole="header">{savedResult ? 'Practice already submitted' : 'Practice session unavailable'}</Text>
    <Text>Open a saved result or start a new practice set.</Text>
    {savedResult && <Button title="View result" onPress={() => router.replace({ pathname: '/test/results', params: { id: savedResult.id } })} />}
    <Button title="Go to practice" onPress={() => router.replace('/(tabs)/practice')} />
  </Screen>;
  return <AssessmentRunner mode="practice" questions={active.questions} answers={active.answers} index={active.currentIndex}
    expiresAt={active.expiresAt} onAnswer={answerQuestion} onNavigate={navigate} onSubmit={finish}
    onExit={() => router.replace('/(tabs)/practice')} />;
}
