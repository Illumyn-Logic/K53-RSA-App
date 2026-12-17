import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank, MAX_HISTORY, TEST_DURATION_MS } from '@/utils/testEngine';
import { localDateKey } from '@/utils/dates';
import modules from '@/data/motorcycleModules.json';
import { questionsForLevel, quickPlayLevels } from '@/utils/quickPlayPath';

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 10, 15, 12));
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
});
afterEach(() => { jest.useRealTimers(); });

const state = () => useAppStore.getState();
const completeActivity = () => {
  const questions = questionBank.slice(0, 5);
  const id = state().startTest('all', questions);
  questions.forEach((question, index) => state().answerQuestion(index, question.correctAnswer));
  state().submitTest(id);
  return id;
};
const completeLevel = (index: number) => {
  const level = quickPlayLevels[index];
  const questions = questionsForLevel(level);
  const id = state().startTest(level.category, questions, 'code8', level.id);
  questions.forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  state().submitTest(id);
  return id;
};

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
  useAppStore.setState({ gamification: { xp: 300, streak: 0, badges: [], lastActiveDate: null } });
  const id = state().startTest('all', questionBank);
  const result = state().submitTest(id)!;
  useAppStore.setState({ testHistory: Array.from({ length: MAX_HISTORY }, (_, index) => ({ ...result, id: 'old-' + index })) });
  state().startTest('all', questionBank);
  state().submitTest();
  expect(state().testHistory).toHaveLength(MAX_HISTORY);
  expect(state().gamification.xp).toBe(300);
});
test('daily rewards follow local calendar days and cannot be claimed twice', () => {
  jest.setSystemTime(new Date(2026, 10, 15, 23, 59));
  completeLevel(0);
  completeLevel(1);
  const id = completeLevel(2);
  state().submitTest(id);
  expect(state().gamification).toMatchObject({ xp: 85, streak: 1, lastActiveDate: localDateKey() });
  jest.setSystemTime(new Date(2026, 10, 16, 0, 1));
  completeLevel(3);
  completeLevel(4);
  expect(state().gamification).toMatchObject({ xp: 200, streak: 2 });
  jest.setSystemTime(new Date(2026, 10, 17, 12));
  completeLevel(4);
  expect(state().gamification.streak).toBe(2); // Catalogue complete: replay cannot supply another day.
  jest.setSystemTime(new Date(2026, 10, 20, 12));
  completeLevel(4);
  expect(state().gamification.streak).toBe(2);
});
test('clock changes into the past do not award another check-in', () => {
  completeActivity();
  jest.setSystemTime(new Date(2026, 10, 14, 12));
  completeActivity();
  expect(state().gamification.xp).toBe(120);
  expect(state().gamification.lastActiveDate).toBeNull();
});
test('module completion is validated and rewards each module once', () => {
  const module = modules.modules[0];
  state().completeModule(module.id);
  state().completeModule(module.id);
  state().completeModule('missing');
  expect(state().completedModules).toEqual([module.id]);
  expect(state().gamification.xp).toBe(module.xp);
});
test('abandoned, partially answered and short sets never earn the daily bonus', () => {
  state().startTest('all', questionBank.slice(0, 5));
  state().answerQuestion(0, 0);
  state().abandonTest();
  expect(state().gamification.xp).toBe(0);
  state().startTest('all', questionBank.slice(0, 6));
  questionBank.slice(0, 5).forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  state().submitTest();
  expect(state().gamification).toMatchObject({ xp: 0, lastActiveDate: null, streak: 0 });
  state().startTest('all', questionBank.slice(0, 4));
  questionBank.slice(0, 4).forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  state().submitTest();
  expect(state().gamification).toMatchObject({ xp: 60, lastActiveDate: null });
});

test('empty and partial submissions retain results and historical awards without completion XP', () => {
  const game = { xp: 500, streak: 7, badges: ['Streak 3', 'Road Legend'], lastActiveDate: '2026-11-14' };
  useAppStore.setState({ gamification: game });
  const id = state().startTest('all', questionBank.slice(0, 5));
  expect(state().submitTest(id)?.correctAnswers).toBe(0);
  state().submitTest(id);
  state().startTest('all', questionBank.slice(0, 5));
  state().answerQuestion(0, questionBank[0].correctAnswer);
  state().submitTest();
  expect(state().testHistory).toHaveLength(2);
  expect(state().gamification).toEqual(game);
});

test('fully answered restored attempts finalized after expiry reward only once on the submission day', () => {
  jest.setSystemTime(new Date(2026, 10, 15, 23, 50));
  const questions = questionBank.slice(0, 5);
  const id = state().startTest('all', questions);
  questions.forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  const saved = JSON.parse(JSON.stringify(state()));
  jest.setSystemTime(new Date(2026, 10, 16, 1));
  useAppStore.setState(normalizeSavedState(saved));
  expect(state().gamification.xp).toBe(0);
  expect(state().currentTest?.id).toBe(id);
  state().submitTest(id);
  state().submitTest(id);
  expect(state().gamification).toMatchObject({ xp: 60, streak: 0, lastActiveDate: null });
  expect(state().testHistory).toHaveLength(1);
});

test('an incomplete expired attempt rejects late answers and earns no completion or daily XP', () => {
  const id = state().startTest('all', questionBank.slice(0, 5));
  state().answerQuestion(0, questionBank[0].correctAnswer);
  jest.advanceTimersByTime(TEST_DURATION_MS);
  state().answerQuestion(1, questionBank[1].correctAnswer);
  expect(state().currentTest?.answers[1]).toBeNull();
  state().submitTest(id);
  expect(state().testHistory).toHaveLength(1);
  expect(state().gamification.xp).toBe(0);
  expect(state().gamification.lastActiveDate).toBeNull();
});

test('restored answers award only on submission; repeated sets earn no second daily bonus', () => {
  state().startTest('all', questionBank.slice(0, 5));
  questionBank.slice(0, 5).forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  expect(state().gamification.xp).toBe(0);
  const id = state().currentTest!.id;
  state().submitTest(id);
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  state().submitTest(id);
  expect(state().gamification.xp).toBe(60);
  completeActivity();
  expect(state().gamification).toMatchObject({ xp: 120, streak: 0 });
  expect(state().testHistory).toHaveLength(2);
});

test('legacy same-day check-in and badges survive without an extra daily reward', () => {
  const game = { xp: 500, streak: 7, badges: ['Streak 3', 'Road Legend'], lastActiveDate: localDateKey() };
  useAppStore.setState(normalizeSavedState({ gamification: game, selectedVehicleType: 'code10' }));
  completeActivity();
  expect(state().gamification).toEqual({ ...game, xp: 560 });
  expect(state().selectedVehicleType).toBe('code10');
});

test('a restored active snapshot whose ID is already in history cannot reward again', () => {
  state().startTest('all', questionBank.slice(0, 5));
  questionBank.slice(0, 5).forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  const stale = state().currentTest;
  const result = state().submitTest()!;
  const xp = state().gamification.xp;
  jest.setSystemTime(new Date(2026, 10, 16, 12));
  useAppStore.setState(normalizeSavedState({ ...state(), currentTest: stale }));
  expect(state().submitTest()).toEqual(result);
  expect(state().gamification.xp).toBe(xp);
  expect(state().testHistory).toHaveLength(1);
  expect(state().currentTest).toBeNull();
});

test('a temporary practice vehicle never changes the primary learning objective', () => {
  state().startTest('all', questionBank.slice(0, 5), 'code1');
  expect(state().selectedVehicleType).toBe('code8');
  expect(state().currentTest?.vehicleType).toBe('code1');
});

test('fully answered guided abandonment earns nothing, and correctness does not gate daily activity', () => {
  useAppStore.setState({ completedQuickPlayLevels: quickPlayLevels.slice(0, 4).map(level => level.id) });
  const level = quickPlayLevels[4];
  const questions = questionsForLevel(level);
  state().startTest(level.category, questions, 'code8', level.id);
  questions.forEach((q, i) => state().answerQuestion(i, (q.correctAnswer + 1) % q.options.length));
  state().abandonTest();
  expect(state().gamification.xp).toBe(0);
  state().startTest(level.category, questions, 'code8', level.id);
  questions.forEach((q, i) => state().answerQuestion(i, (q.correctAnswer + 1) % q.options.length));
  state().submitTest();
  expect(state().gamification).toMatchObject({ xp: 50, streak: 1, lastActiveDate: localDateKey() });
});

test('qualifying completion extends historical streaks and preserves seven-day badges', () => {
  useAppStore.setState({ gamification: { xp: 200, streak: 6, badges: ['Streak 3'], lastActiveDate: '2026-11-14' } });
  completeLevel(0); completeLevel(1); completeLevel(2);
  expect(state().gamification).toMatchObject({ xp: 285, streak: 7, badges: ['Streak 3', 'Road Legend'] });
});

test('reset removes learning records and preserves onboarding and vehicle preference', async () => {
  state().setOnboardingCompleted(true);
  state().setUserProfile('learner');
  state().setVehicleType('code1');
  completeActivity();
  state().completeModule(modules.modules[0].id);
  state().startTest('all', questionBank);
  await state().resetProgress();
  expect(state()).toMatchObject({
    onboardingCompleted: true, userProfile: 'learner', selectedVehicleType: 'code1',
    currentTest: null, testHistory: [], completedModules: [],
    gamification: { xp: 0, streak: 0, badges: [], lastActiveDate: null },
  });
});
