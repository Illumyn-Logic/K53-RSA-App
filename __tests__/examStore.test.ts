import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { examKey } from '@/utils/examEngine';
import { questionBank } from '@/utils/testEngine';
import { examDemonstration } from '@/data/examCatalogue';
import { syntheticSet } from './examFixtures';

jest.mock('@/data/examCatalogue', () => {
  const actual = jest.requireActual('@/data/examCatalogue');
  const { syntheticSet } = jest.requireActual('./examFixtures');
  return { ...actual, getExamSet: (id: string, version: string) =>
    ['synthetic-a', 'synthetic-b'].includes(id) && version === '1'
      ? syntheticSet(id, id === 'synthetic-a' ? 2 : 3) : actual.getExamSet(id, version) };
});
const state = () => useAppStore.getState();
beforeEach(() => {
  jest.useFakeTimers(); jest.setSystemTime(new Date('2026-12-17T10:00:00Z'));
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true, demoAttempt: null, demoResult: null });
});
afterEach(() => jest.useRealTimers());
const practiceState = () => {
  const s = state();
  return { currentTest: s.currentTest, testHistory: s.testHistory, gamification: s.gamification,
    daily: s.dailyLearningActivity, performance: s.quickPlayPerformance, levels: s.completedQuickPlayLevels,
    modules: s.completedModules, preference: s.selectedVehicleType };
};

test('two independent papers coexist with practice; selection, edits, submission and replay never award learning rewards', () => {
  state().setVehicleType('code1');
  state().startTest('all', questionBank.slice(0, 2)); state().answerQuestion(0, 0);
  const before = practiceState();
  const a = state().startExam('synthetic-a', '1', 2);
  const b = state().startExam('synthetic-b', '1', 3);
  expect(state().startExam('synthetic-a', '1', 2)).toBe(a);
  expect(() => state().startExam('synthetic-a', '1', 3)).toThrow();
  expect(() => state().startExam('unknown', '1', 1)).toThrow();
  state().answerExam(a, 0, 1); state().answerExam(a, 0, 0); state().navigateExam(a, 2);
  state().answerExam(a, 99, 0); state().navigateExam(a, -1); state().answerExam('unknown', 0, 0);
  expect(state().mockAttempts[examKey('synthetic-a', '1')]).toMatchObject({ answers: [0, null, null, null, null, null], currentIndex: 2 });
  expect(state().mockAttempts[examKey('synthetic-b', '1')].answers.every(a => a === null)).toBe(true);
  const result = state().submitExam(a);
  expect(state().submitExam(a)).toEqual(result);
  expect(state().mockHistory).toHaveLength(1);
  expect(state().mockAttempts[examKey('synthetic-b', '1')].id).toBe(b);
  expect(state().mockAttempts[examKey('synthetic-a', '1')]).toBeUndefined();
  expect(state().startExam('synthetic-a', '1', 2)).not.toBe(a);
  state().abandonExam(b);
  expect(practiceState()).toEqual(before);
});

test('demonstration answers and results are volatile and never enter either history', () => {
  state().startTest('all', questionBank.slice(0, 2));
  const before = practiceState();
  const id = state().startExam(examDemonstration.id, '1', 1);
  state().answerExam(id, 0, 1); state().answerExam(id, 0, 0); state().navigateExam(id, 1);
  expect(state().demoAttempt?.answers[0]).toBe(0);
  expect(state().submitExam(id)?.outcome).toBe('demo');
  expect(state().submitExam(id)?.id).toBe(id);
  expect(state().demoAttempt).toBeNull();
  expect(state().mockHistory).toEqual([]);
  expect(state().submittedMockIds).toEqual([]);
  expect(practiceState()).toEqual(before);
  const options = useAppStore.persist.getOptions();
  const saved = options.partialize!(state());
  expect(saved).not.toHaveProperty('demoAttempt'); expect(saved).not.toHaveProperty('demoResult');
  const restored = options.merge!(saved, state());
  expect(restored.demoResult).toBeNull();
  const next = state().startExam(examDemonstration.id, '1', 2);
  state().abandonExam(next); expect(state().demoAttempt).toBeNull();
});

test('expiry rejects late edits, restores the original deadline and finalizes only once even after history eviction', () => {
  const id = state().startExam('synthetic-a', '1', 2);
  state().answerExam(id, 0, 0);
  const active = state().mockAttempts[examKey('synthetic-a', '1')];
  jest.advanceTimersByTime(120000);
  state().answerExam(id, 1, 0);
  expect(state().mockAttempts[examKey('synthetic-a', '1')].answers[1]).toBeNull();
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  expect(state().mockAttempts[examKey('synthetic-a', '1')].expiresAt).toBe(active.expiresAt);
  expect(state().submitExam(id)).toMatchObject({ reason: 'expired', correctAnswers: 1 });
  useAppStore.setState({ mockAttempts: { [examKey('synthetic-a', '1')]: active } });
  state().answerExam(id, 1, 0);
  expect(state().submitExam(id)?.id).toBe(id);
  expect(state().mockAttempts).toEqual({});
  useAppStore.setState({ mockHistory: [], mockAttempts: { [examKey('synthetic-a', '1')]: active } });
  expect(state().submitExam(id)).toBeNull(); expect(state().mockAttempts).toEqual({});
  expect(state().gamification.xp).toBe(0);
});

test.each([0, 1, 2])('version %i migration preserves practice snapshots, awards and preferences; version 2 persists independent exams', async version => {
  state().setVehicleType('code1'); state().startTest('all', questionBank.slice(0, 2)); state().answerQuestion(0, 0);
  useAppStore.setState({ gamification: { xp: 321, streak: 2, badges: ['legacy-award'], lastActiveDate: '2026-12-16' } });
  const before = practiceState();
  const id = state().startExam('synthetic-a', '1', 2);
  state().answerExam(id, 1, 1); state().navigateExam(id, 1);
  const options = useAppStore.persist.getOptions();
  expect(options.version).toBe(2);
  const migrated = await options.migrate!(JSON.parse(JSON.stringify(options.partialize!(state()))), version);
  const restored = options.merge!(migrated, state());
  expect(restored.currentTest).toEqual(before.currentTest);
  expect(restored.gamification).toEqual(before.gamification);
  expect(restored.selectedVehicleType).toBe('code1');
  expect(restored.mockAttempts[examKey('synthetic-a', '1')]).toMatchObject({ id, currentIndex: 1, answers: [null, 1, null, null, null, null] });
  expect(normalizeSavedState({ currentTest: before.currentTest, gamification: before.gamification }).mockAttempts).toEqual({});
});

test('new source attempts remain provisional and pending papers cannot start; reset clears exams but retains setup', async () => {
  state().setVehicleType('code1'); state().setOnboardingCompleted(true);
  const id = state().startExam('hmv-test-01', '1', 3);
  expect(state().submitExam(id)?.outcome).toBe('provisional');
  expect(() => state().startExam('light-test-01', '1', 2)).toThrow();
  await state().resetProgress();
  expect(state()).toMatchObject({ selectedVehicleType: 'code1', onboardingCompleted: true, mockAttempts: {}, mockHistory: [], submittedMockIds: [] });
  expect(syntheticSet().questions[0].question).toContain('Synthetic');
});
