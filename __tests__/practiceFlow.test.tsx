import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank, TEST_DURATION_MS } from '@/utils/testEngine';
import TestScreen from '@/app/test/[id]';
import ResultsScreen from '@/app/test/results';
import { questionsForLevel, quickPlayLevels } from '@/utils/quickPlayPath';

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
  expect(useAppStore.getState().gamification.xp).toBe(0);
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

test('incorrect-answer review filters snapshots without changing saved answers or rewards', async () => {
  const state = useAppStore.getState();
  state.answerQuestion(0, questionBank[0].correctAnswer);
  state.answerQuestion(1, (questionBank[1].correctAnswer + 1) % questionBank[1].options.length);
  state.submitTest(mockParams.id);
  const before = JSON.stringify(useAppStore.getState().testHistory);
  const xp = useAppStore.getState().gamification.xp;
  await render(<ResultsScreen />);
  await fireEvent.press(screen.getByText('Review incorrect answers'));
  expect(screen.queryByText(questionBank[0].explanation)).toBeNull();
  expect(screen.getByText(questionBank[1].explanation)).toBeTruthy();
  await fireEvent.press(screen.getByText('Show all answers'));
  expect(screen.getByText(questionBank[0].explanation)).toBeTruthy();
  expect(JSON.stringify(useAppStore.getState().testHistory)).toBe(before);
  expect(useAppStore.getState().gamification.xp).toBe(xp);
});

test('new guided learning has no countdown, survives a long pause and shows stars after full submission', async () => {
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  mockParams = { id: useAppStore.getState().startTest(level.category, questions, 'code8', level.id) };
  const runner = await render(<TestScreen />);
  expect(screen.getByText('At your pace')).toBeTruthy();
  await act(() => { jest.setSystemTime(Date.now() + TEST_DURATION_MS * 3); jest.advanceTimersByTime(1000); });
  expect(useAppStore.getState().currentTest?.id).toBe(mockParams.id);
  await fireEvent.press(screen.getByText('B. ' + questions[0].options[questions[0].correctAnswer]));
  await fireEvent.press(screen.getByText('Submit practice'));
  await runner.unmount();
  await render(<ResultsScreen />);
  expect(screen.getByText('This completion: 3 of 3 stars. Personal best: 100% · 3 of 3 stars.')).toBeTruthy();
  expect(useAppStore.getState().gamification.xp).toBe(10);
});

test('original mistakes remain reviewable after a correct replay and clearing ordinary history', async () => {
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  for (const answer of [0, questions[0].correctAnswer]) {
    const id = useAppStore.getState().startTest(level.category, questions, 'code8', level.id);
    useAppStore.getState().answerQuestion(0, answer);
    useAppStore.getState().submitTest(id);
    mockParams = { id };
  }
  useAppStore.getState().clearHistory();
  await render(<ResultsScreen />);
  await fireEvent.press(screen.getByText('Review earlier mistakes in this level'));
  expect(screen.getByText('Earlier answer: ' + questions[0].options[0])).toBeTruthy();
  expect(screen.getByText('Answered correctly on your latest completion.')).toBeTruthy();
  expect(useAppStore.getState().testHistory).toEqual([]);
  expect(useAppStore.getState().gamification.xp).toBe(5);
});
