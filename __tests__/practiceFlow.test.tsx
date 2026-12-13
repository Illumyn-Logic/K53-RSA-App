import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank, TEST_DURATION_MS } from '@/utils/testEngine';
import TestScreen from '@/app/test/[id]';
import ResultsScreen from '@/app/test/results';

const mockRouter = { replace: jest.fn(), push: jest.fn() };
let mockParams = { id: '' };
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useFocusEffect: (effect: () => void) => jest.requireActual('react').useEffect(effect, [effect]),
}));
jest.mock('@/components/ui/Screen', () => ({
  Screen: ({ children }: { children: React.ReactNode }) => {
    const { View } = jest.requireActual('react-native');
    return <View>{children}</View>;
  },
}));

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-11-15T10:00:00Z'));
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
  mockParams = { id: useAppStore.getState().startTest('all', questionBank) };
});
afterEach(() => { jest.useRealTimers(); });

// Leave room for the first native render on cold workers and the full remount.
// Practice deadlines are verified separately with the fake clock below.
test('a learner can answer, save, and resume at the same question', async () => {
  const first = await render(<TestScreen />);
  await fireEvent.press(screen.getByText('A. ' + questionBank[0].options[0]));
  await fireEvent.press(screen.getByText('Next'));
  await fireEvent.press(screen.getByText('Save and exit'));
  expect(mockRouter.replace).toHaveBeenCalledWith('/(tabs)/practice');
  await first.unmount();
  await render(<TestScreen />);
  expect(screen.getByText('Question 2 / ' + questionBank.length)).toBeTruthy();
  expect(useAppStore.getState().currentTest!.answers[0]).toBe(0);
}, 10000);
test('submission asks the learner to confirm unanswered questions', async () => {
  await render(<TestScreen />);
  await fireEvent.press(screen.getByText('Submit practice'));
  expect(useAppStore.getState().testHistory).toHaveLength(0);
  await fireEvent.press(screen.getByText('Submit with unanswered questions'));
  expect(useAppStore.getState().testHistory).toHaveLength(1);
  expect(mockRouter.replace).toHaveBeenCalledWith({ pathname: '/test/results', params: { id: mockParams.id } });
});
test('a background time jump submits only once', async () => {
  await render(<TestScreen />);
  await act(() => {
    jest.setSystemTime(Date.now() + TEST_DURATION_MS + 1000);
    jest.advanceTimersByTime(1000);
  });
  expect(useAppStore.getState().testHistory).toHaveLength(1);
  expect(useAppStore.getState().gamification.xp).toBe(30);
  expect(mockRouter.replace).toHaveBeenCalledTimes(1);
});
test('untrusted session links cannot overwrite saved practice', async () => {
  const saved = mockParams.id;
  mockParams = { id: 'unknown-session' };
  await render(<TestScreen />);
  expect(screen.getByText('Practice session unavailable')).toBeTruthy();
  expect(useAppStore.getState().currentTest!.id).toBe(saved);
});
test('results must exist in local history', async () => {
  mockParams = { id: 'forged-result' };
  await render(<ResultsScreen />);
  expect(screen.getByText('Result unavailable')).toBeTruthy();
});
test('saved results provide the selected answer and explanation', async () => {
  const store = useAppStore.getState();
  store.answerQuestion(0, questionBank[0].correctAnswer);
  store.submitTest(mockParams.id);
  await render(<ResultsScreen />);
  expect(screen.getByText('Review your answers')).toBeTruthy();
  expect(screen.getByText(questionBank[0].explanation)).toBeTruthy();
});
