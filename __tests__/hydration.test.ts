import { createJSONStorage } from 'zustand/middleware';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState, type SavedState } from '@/utils/persistedState';
import { questionBank } from '@/utils/testEngine';

const initialOptions = useAppStore.persist.getOptions();
afterEach(() => { useAppStore.persist.setOptions(initialOptions); });

test('asynchronous hydration waits for saved state before marking startup ready', async () => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: false });
  let deliver!: (value: string) => void;
  useAppStore.persist.setOptions({ storage: createJSONStorage<SavedState>(() => ({
    getItem: () => new Promise<string>((resolve) => { deliver = resolve; }),
    setItem: jest.fn(), removeItem: jest.fn(),
  })) });
  const loading = useAppStore.persist.rehydrate();
  expect(useAppStore.getState().hasHydrated).toBe(false);
  deliver(JSON.stringify({ state: { onboardingCompleted: true, gamification: { xp: 150 } }, version: 0 }));
  await loading;
  expect(useAppStore.getState()).toMatchObject({ hasHydrated: true, onboardingCompleted: true, userProfile: 'learner', gamification: { xp: 150 } });
});
test('saved sessions restore without creating a different question set', async () => {
  useAppStore.getState().startTest('all', questionBank);
  useAppStore.getState().answerQuestion(0, 0);
  const currentTest = useAppStore.getState().currentTest;
  useAppStore.setState({ currentTest: null, hasHydrated: false });
  useAppStore.persist.setOptions({ storage: createJSONStorage<SavedState>(() => ({
    getItem: async () => JSON.stringify({ state: { currentTest }, version: 1 }),
    setItem: jest.fn(), removeItem: jest.fn(),
  })) });
  await useAppStore.persist.rehydrate();
  expect(useAppStore.getState().currentTest).toEqual(currentTest);
});
test('corrupted JSON does not leave the app stuck at startup', async () => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: false });
  useAppStore.persist.setOptions({ storage: createJSONStorage<SavedState>(() => ({
    getItem: async () => '{corrupted JSON',
    setItem: jest.fn(), removeItem: jest.fn(),
  })) });
  await useAppStore.persist.rehydrate();
  expect(useAppStore.getState().hasHydrated).toBe(true);
  expect(useAppStore.getState().testHistory).toEqual([]);
});

test('version-one history and historical daily rewards hydrate without reward replay', async () => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: false });
  const id = useAppStore.getState().startTest('all', questionBank.slice(0, 5));
  questionBank.slice(0, 5).forEach((q, i) => useAppStore.getState().answerQuestion(i, q.correctAnswer));
  const result = useAppStore.getState().submitTest(id)!;
  const saved = normalizeSavedState({
    onboardingCompleted: true, selectedVehicleType: 'code10', testHistory: [result],
    gamification: { xp: 700, streak: 7, badges: ['Streak 3', 'Road Legend'], lastActiveDate: '2026-12-13' },
  });
  useAppStore.persist.setOptions({ storage: createJSONStorage<SavedState>(() => ({
    getItem: async () => JSON.stringify({ state: saved, version: 1 }),
    setItem: jest.fn(), removeItem: jest.fn(),
  })) });
  await useAppStore.persist.rehydrate();
  expect(normalizeSavedState(useAppStore.getState())).toEqual(saved);
});
