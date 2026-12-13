import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank, MAX_HISTORY, TEST_DURATION_MS } from '@/utils/testEngine';
import { localDateKey } from '@/utils/dates';
import modules from '@/data/motorcycleModules.json';

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 10, 15, 12));
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
});
afterEach(() => { jest.useRealTimers(); });

const state = () => useAppStore.getState();

test('empty, duplicate or mismatched question sets are rejected', () => {
  expect(() => state().startTest('all', [])).toThrow();
  expect(() => state().startTest('all', [questionBank[0], questionBank[0]])).toThrow();
  expect(() => state().startTest('road_signs', [questionBank[0]])).toThrow();
});
test('answers are bounded and lock after feedback', () => {
  state().startTest('all', questionBank);
  state().answerQuestion(-1, 0);
  state().answerQuestion(0, 99);
  state().answerQuestion(0.5, 0);
  expect(state().currentTest!.answers.every((answer) => answer === null)).toBe(true);
  state().answerQuestion(0, 1);
  state().answerQuestion(0, 0);
  expect(state().currentTest!.answers[0]).toBe(1);
  state().setQuestionIndex(2);
  state().setQuestionIndex(999);
  expect(state().currentTest!.currentIndex).toBe(2);
});
test('expired sessions do not accept new answers', () => {
  state().startTest('all', questionBank);
  jest.advanceTimersByTime(TEST_DURATION_MS);
  state().answerQuestion(0, 0);
  expect(state().currentTest!.answers[0]).toBeNull();
});
test('submitting twice stores one result and awards XP once', () => {
  const id = state().startTest('all', questionBank, 'code1');
  questionBank.forEach((question, index) => state().answerQuestion(index, question.correctAnswer));
  state().setVehicleType('code10');
  const first = state().submitTest(id);
  const second = state().submitTest(id);
  expect(second).toEqual(first);
  expect(first).toMatchObject({ score: 100, vehicleType: 'code1' });
  expect(state().testHistory).toHaveLength(1);
  expect(state().gamification.xp).toBe(60);
  expect(state().currentTest).toBeNull();
  expect(state().submitTest()).toBeNull();
});
test('a stale submission cannot finish another active session', () => {
  const oldId = state().startTest('all', questionBank);
  state().submitTest(oldId);
  const newId = state().startTest('all', questionBank);
  state().submitTest(oldId);
  expect(state().currentTest!.id).toBe(newId);
  expect(state().testHistory).toHaveLength(1);
});
test('history stays bounded while lifetime XP remains', () => {
  const id = state().startTest('all', questionBank);
  const result = state().submitTest(id)!;
  useAppStore.setState({ testHistory: Array.from({ length: MAX_HISTORY }, (_, index) => ({ ...result, id: 'old-' + index })) });
  state().startTest('all', questionBank);
  state().submitTest();
  expect(state().testHistory).toHaveLength(MAX_HISTORY);
  expect(state().gamification.xp).toBe(60);
});
test('daily rewards follow local calendar days and cannot be claimed twice', () => {
  jest.setSystemTime(new Date(2026, 10, 15, 23, 59));
  state().completeDailyCheckIn();
  state().completeDailyCheckIn();
  expect(state().gamification).toMatchObject({ xp: 25, streak: 1, lastActiveDate: localDateKey() });
  jest.setSystemTime(new Date(2026, 10, 16, 0, 1));
  state().completeDailyCheckIn();
  expect(state().gamification).toMatchObject({ xp: 50, streak: 2 });
  jest.setSystemTime(new Date(2026, 10, 17, 12));
  state().completeDailyCheckIn();
  expect(state().gamification.badges).toContain('Streak 3');
  jest.setSystemTime(new Date(2026, 10, 20, 12));
  state().completeDailyCheckIn();
  expect(state().gamification.streak).toBe(1);
});
test('clock changes into the past do not award another check-in', () => {
  state().completeDailyCheckIn();
  jest.setSystemTime(new Date(2026, 10, 14, 12));
  state().completeDailyCheckIn();
  expect(state().gamification.xp).toBe(25);
});
test('module completion is validated and rewards each module once', () => {
  const module = modules.modules[0];
  state().completeModule(module.id);
  state().completeModule(module.id);
  state().completeModule('missing');
  expect(state().completedModules).toEqual([module.id]);
  expect(state().gamification.xp).toBe(module.xp);
});
test('reset removes learning records and preserves onboarding and vehicle preference', async () => {
  state().setOnboardingCompleted(true);
  state().setUserProfile('learner');
  state().setVehicleType('code1');
  state().completeDailyCheckIn();
  state().completeModule(modules.modules[0].id);
  state().startTest('all', questionBank);
  await state().resetProgress();
  expect(state()).toMatchObject({
    onboardingCompleted: true, userProfile: 'learner', selectedVehicleType: 'code1',
    currentTest: null, testHistory: [], completedModules: [],
    gamification: { xp: 0, streak: 0, badges: [], lastActiveDate: null },
  });
});
