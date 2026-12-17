import { act, fireEvent, render, screen } from '@testing-library/react-native';
import ExaminationHome from '@/app/exams/index';
import ExaminationScreen from '@/app/exams/[id]';
import ExaminationResults from '@/app/exams/results';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { examKey } from '@/utils/examEngine';
import { questionBank } from '@/utils/testEngine';
import { hmvTest1Preview } from '@/data/hmvTest1Preview';
import { examDemonstration } from '@/data/examCatalogue';

const mockRouter = { push: jest.fn(), replace: jest.fn() };
let mockParams: { id?: string; paperId?: string; paperVersion?: string; code?: string } = { id: '' };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => mockParams,
  useFocusEffect: (effect: () => void) => jest.requireActual('react').useEffect(effect, [effect]) }));
jest.mock('@/components/ui/Screen', () => ({ Screen: ({ children }: { children: React.ReactNode }) => {
  const { View } = jest.requireActual('react-native'); return <View>{children}</View>;
} }));

beforeEach(() => {
  jest.useFakeTimers(); jest.setSystemTime(new Date('2026-12-17T10:00:00Z'));
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true, demoAttempt: null, demoResult: null });
  mockParams = { id: '' };
});
afterEach(() => jest.useRealTimers());
const state = () => useAppStore.getState();

test('the target code is required and unsupplied light papers stay unavailable', async () => {
  state().setVehicleType('code1');
  await render(<ExaminationHome />);
  expect(screen.getByText('Select a vehicle class to see its papers.')).toBeTruthy();
  expect(screen.queryByText('Start Test 1')).toBeNull();
  await fireEvent.press(screen.getByRole('radio', { name: 'Light motor vehicle' }));
  expect(screen.getByRole('button', { name: 'Test 1 — Not yet added', disabled: true })).toBeTruthy();
}, 10000);

test('starting the supplied heavy paper preserves practice and the saved learning preference', async () => {
  state().setVehicleType('code1'); const practiceId = state().startTest('all', questionBank.slice(0, 2));
  await render(<ExaminationHome />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  await fireEvent.press(screen.getByText('Open Test 1'));
  await fireEvent.press(screen.getByText('Start Test 1'));
  const active = state().mockAttempts[examKey('hmv-test-01', '1')];
  expect(mockRouter.push).toHaveBeenCalledWith({ pathname: '/exams/[id]', params: { id: active.id } });
  expect(active.learnerCode).toBe(3);
  expect(state().selectedVehicleType).toBe('code1'); expect(state().currentTest?.id).toBe(practiceId);
}, 10000);

test('opening a paper offers its optional demonstration before creating any timed attempt', async () => {
  await render(<ExaminationHome />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  await fireEvent.press(screen.getByText('Open Test 1'));
  expect(screen.getByText('Before Test 1')).toBeTruthy();
  expect(screen.getByText('64 questions · 60 minutes')).toBeTruthy();
  expect(screen.getByText('Try Test 1 demonstration')).toBeTruthy();
  expect(screen.getByText('Start Test 1')).toBeTruthy();
  expect(state().mockAttempts).toEqual({}); expect(state().demoAttempt).toBeNull();
}, 10000);

test('the paper preparation starts its four original demonstration questions with a return to that paper', async () => {
  const saved = state().startTest('all', questionBank.slice(0, 2));
  await render(<ExaminationHome />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  await fireEvent.press(screen.getByText('Open Test 1'));
  await fireEvent.press(screen.getByText('Try Test 1 demonstration'));
  expect(state().demoAttempt?.set.questions.map(q => q.ref.questionId)).toEqual(['demo-01', 'demo-02', 'demo-03', 'demo-04']);
  expect(mockRouter.push).toHaveBeenCalledWith({ pathname: '/exams/[id]', params: {
    id: state().demoAttempt!.id, paperId: 'hmv-test-01', paperVersion: '1',
  } });
  expect(state().mockAttempts).toEqual({}); expect(state().currentTest?.id).toBe(saved); expect(state().gamification.xp).toBe(0);
}, 10000);

test('exiting a paper demonstration returns to preparation without starting the examination', async () => {
  mockParams = { id: state().startExam('hmv-test-01-demo', '1', 3), paperId: 'hmv-test-01', paperVersion: '1' };
  await render(<ExaminationScreen />);
  await fireEvent.press(screen.getByText('Exit demonstration'));
  expect(mockRouter.replace).toHaveBeenCalledWith({ pathname: '/exams', params: {
    paperId: 'hmv-test-01', paperVersion: '1', code: '3',
  } });
  expect(state().demoAttempt).toBeNull(); expect(state().mockAttempts).toEqual({});
}, 10000);

test('a validated return link restores the paper preparation and target without altering the learning preference', async () => {
  state().setVehicleType('code1');
  mockParams = { paperId: 'hmv-test-01', paperVersion: '1', code: '3' };
  await render(<ExaminationHome />);
  expect(screen.getByText('Before Test 1')).toBeTruthy();
  expect(screen.getByRole('radio', { name: 'Heavy motor vehicle' }).props.accessibilityState.checked).toBe(true);
  expect(state().selectedVehicleType).toBe('code1'); expect(state().mockAttempts).toEqual({});
});

test('finishing the paper demonstration keeps the return context and never submits a mock', async () => {
  const id = state().startExam('hmv-test-01-demo', '1', 3);
  const attempt = state().demoAttempt!;
  attempt.set.questions.forEach((q, i) => state().answerExam(id, i, q.correctAnswer));
  mockParams = { id, paperId: 'hmv-test-01', paperVersion: '1' };
  await render(<ExaminationScreen />);
  await fireEvent.press(screen.getByText('Finish demonstration'));
  expect(mockRouter.replace).toHaveBeenCalledWith({ pathname: '/exams/results', params: { id, paperId: 'hmv-test-01', paperVersion: '1' } });
  expect(state().mockHistory).toEqual([]); expect(state().mockAttempts).toEqual({});
});

test('demonstration results start a clean full paper only on explicit action with a fresh deadline', async () => {
  const saved = state().startTest('all', questionBank.slice(0, 2));
  const id = state().startExam('hmv-test-01-demo', '1', 3);
  state().answerExam(id, 0, 1); state().submitExam(id);
  jest.setSystemTime(Date.now() + 300000);
  mockParams = { id, paperId: 'hmv-test-01', paperVersion: '1' };
  await render(<ExaminationResults />);
  expect(screen.getByText('Ready for Test 1?')).toBeTruthy(); expect(state().mockAttempts).toEqual({});
  await fireEvent.press(screen.getByText('Start Test 1'));
  const paper = state().mockAttempts[examKey('hmv-test-01', '1')];
  expect(paper.set.questions).toHaveLength(64); expect(paper.answers.every(answer => answer === null)).toBe(true);
  expect(paper.expiresAt).toBe(Date.now() + 3600000);
  expect(state().currentTest?.id).toBe(saved); expect(state().testHistory).toEqual([]); expect(state().gamification.xp).toBe(0);
}, 10000);

test('a demonstration cannot pause or replace an existing paper when returning to its results', async () => {
  const id = state().startExam('hmv-test-01', '1', 3);
  state().answerExam(id, 0, 1);
  const saved = state().mockAttempts[examKey('hmv-test-01', '1')];
  const demoId = state().startExam('hmv-test-01-demo', '1', 3); state().submitExam(demoId);
  jest.setSystemTime(Date.now() + 300000);
  mockParams = { id: demoId, paperId: 'hmv-test-01', paperVersion: '1' };
  await render(<ExaminationResults />);
  expect(screen.getByText(/its original deadline has continued/)).toBeTruthy();
  await fireEvent.press(screen.getByText('Resume Test 1'));
  expect(state().mockAttempts[examKey('hmv-test-01', '1')]).toEqual(saved);
  expect(mockRouter.replace).toHaveBeenLastCalledWith({ pathname: '/exams/[id]', params: { id } });
}, 10000);

test('a saved paper does not preselect the code on a fresh selector visit', async () => {
  state().startExam('hmv-test-01', '1', 3);
  await render(<ExaminationHome />);
  expect(screen.getByText('Select a vehicle class to see its papers.')).toBeTruthy();
}, 10000);

test('mock answers stay editable without revealing correctness or explanations', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id };
  await render(<ExaminationScreen />);
  const question = hmvTest1Preview.questions[0];
  await fireEvent.press(screen.getByText('A. ' + question.options[0]));
  await fireEvent.press(screen.getByText('B. ' + question.options[1]));
  expect(state().mockAttempts[examKey('hmv-test-01', '1')].answers[0]).toBe(1);
  expect(screen.queryByText(/Source suggestion:/)).toBeNull();
  expect(screen.queryByLabelText(/correct answer/i)).toBeNull();
}, 10000);

test('save and resume retain the current question, answer and original deadline', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id };
  state().answerExam(id, 0, 1);
  const deadline = state().mockAttempts[examKey('hmv-test-01', '1')].expiresAt;
  const view = await render(<ExaminationScreen />);
  await fireEvent.press(screen.getByText('Next')); await fireEvent.press(screen.getByText('Save and exit'));
  expect(mockRouter.replace).toHaveBeenCalledWith('/exams');
  await view.unmount(); await render(<ExaminationScreen />);
  expect(screen.getByText('Question 2 / 64')).toBeTruthy();
  expect(state().mockAttempts[examKey('hmv-test-01', '1')]).toMatchObject({ expiresAt: deadline, answers: [1, ...Array(63).fill(null)] });
}, 10000);

test('answer-status review distinguishes unanswered questions and navigates directly', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id };
  state().answerExam(id, 0, 1);
  await render(<ExaminationScreen />);
  await fireEvent.press(screen.getByText('Review answer status'));
  expect(screen.getByText('1: Answered')).toBeTruthy(); expect(screen.getByText('2: Unanswered')).toBeTruthy();
  await fireEvent.press(screen.getByText('13: Unanswered'));
  expect(screen.getByText('Question 13 / 64')).toBeTruthy();
}, 10000);

test('the original two-image question supports enlargement and closing the illustration', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id }; state().navigateExam(id, 12);
  await render(<ExaminationScreen />);
  const images = screen.getAllByLabelText(/Source Test 1 question 13, illustration/);
  expect(images).toHaveLength(2);
  await fireEvent.press(screen.getByText('Enlarge illustration 2'));
  expect(screen.getByText('Zoom in')).toBeTruthy();
  await fireEvent.press(screen.getByText('Close illustration'));
}, 10000);

test('mock submission requires confirmation and awards no learning XP', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id };
  await render(<ExaminationScreen />);
  await fireEvent.press(screen.getByText('Submit examination'));
  expect(state().mockHistory).toHaveLength(0);
  await fireEvent.press(screen.getByText('Submit with unanswered questions'));
  expect(state().mockHistory).toHaveLength(1); expect(state().gamification.xp).toBe(0);
  expect(mockRouter.replace).toHaveBeenLastCalledWith({ pathname: '/exams/results', params: { id } });
}, 10000);

test('returning after the deadline finalizes once; result labels provisional suggestions and separate sections', async () => {
  const id = state().startExam('hmv-test-01', '1', 3); mockParams = { id };
  jest.setSystemTime(Date.now() + 3600001);
  const view = await render(<ExaminationScreen />);
  await act(() => { jest.advanceTimersByTime(1000); });
  expect(state().mockHistory).toHaveLength(1); expect(state().mockHistory[0].reason).toBe('expired');
  await view.unmount(); await render(<ExaminationResults />);
  expect(screen.getByText('Provisional answer comparison')).toBeTruthy();
  expect(screen.getAllByText(/Provisional source target:/)).toHaveLength(3);
  expect(screen.getByText(/Provisional answers—not a verified pass result/)).toBeTruthy();
  expect(screen.getAllByText(/Source suggestion:/)).toHaveLength(1);
  await fireEvent.press(screen.getByText('Next review question'));
  expect(screen.getByText('Review 2 of 64 · Source question 2')).toBeTruthy();
}, 10000);

test('unknown examination links preserve unfinished practice', async () => {
  const saved = state().startTest('all', questionBank.slice(0, 2)); mockParams = { id: 'unknown' };
  await render(<ExaminationScreen />);
  expect(screen.getByText('Examination session unavailable')).toBeTruthy();
  expect(state().currentTest?.id).toBe(saved); expect(state().mockHistory).toEqual([]);
});

test('the legacy interface demonstration supports navigation and exits without saving results', async () => {
  const saved = state().startTest('all', questionBank.slice(0, 2));
  mockParams = { id: state().startExam(examDemonstration.id, '1', 2) };
  await render(<ExaminationScreen />);
  expect(screen.getByText('Untimed demonstration')).toBeTruthy();
  await fireEvent.press(screen.getByText('Next'));
  expect(screen.getByText(examDemonstration.questions[1].question)).toBeTruthy();
  await fireEvent.press(screen.getByText('Exit demonstration'));
  expect(state().demoAttempt).toBeNull(); expect(state().demoResult).toBeNull();
  expect(state().mockHistory).toEqual([]); expect(state().testHistory).toEqual([]);
  expect(state().currentTest?.id).toBe(saved); expect(state().gamification.xp).toBe(0);
});
