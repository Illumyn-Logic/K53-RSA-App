import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { storage, markStorageUnavailable, persistConfirmedReset } from '@/utils/storage';
import { normalizeSavedState, type SavedState } from '@/utils/persistedState';
import { calendarDayDifference, localDateKey } from '@/utils/dates';
import { isQuestion, isVehicleType, MAX_HISTORY, PRACTICE_TARGET, remainingSeconds, scoreTest, TEST_DURATION_MS } from '@/utils/testEngine';
import type { CurrentTest, GamificationState, Question, TestResult, UserProfile, VehicleType } from '@/types/models';
import motorcycleModules from '@/data/motorcycleModules.json';
export type { Question, TestResult, VehicleType, GamificationState, UserProfile } from '@/types/models';

const STORAGE_KEY = 'k53-app-store';
const STORAGE_VERSION = 1;

type AppState = {
  hasHydrated: boolean;
  onboardingCompleted: boolean;
  userProfile: UserProfile | null;
  selectedVehicleType: VehicleType;
  testHistory: TestResult[];
  currentTest: CurrentTest | null;
  gamification: GamificationState;
  completedModules: string[];
  setHasHydrated: (ready: boolean) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  setUserProfile: (profile: UserProfile) => void;
  setVehicleType: (type: VehicleType) => void;
  startTest: (category: string, questions: Question[], vehicleType?: VehicleType) => string;
  answerQuestion: (questionIndex: number, answerIndex: number) => void;
  setQuestionIndex: (index: number) => void;
  submitTest: (id?: string) => TestResult | null;
  abandonTest: () => void;
  clearHistory: () => void;
  resetProgress: () => Promise<boolean>;
  completeModule: (id: string) => void;
  completeDailyCheckIn: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...normalizeSavedState(null),
      hasHydrated: false,
      setHasHydrated: (ready) => set({ hasHydrated: ready }),
      setOnboardingCompleted: (completed) => set({ onboardingCompleted: completed }),
      setUserProfile: (profile) => set({ userProfile: profile }),
      setVehicleType: (type) => set({ selectedVehicleType: type }),
      startTest: (category, questions, vehicleType = get().selectedVehicleType) => {
        if (!isVehicleType(vehicleType) || !questions.length || questions.length > 100 || !questions.every(isQuestion) ||
          new Set(questions.map((q) => q.id)).size !== questions.length ||
          questions.some((q) => category !== 'all' && q.category !== category)) {
          throw new Error('Choose a category with available practice questions');
        }
        const now = Date.now();
        const id = now.toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        set({
          selectedVehicleType: vehicleType,
          currentTest: {
            id, questions, category, vehicleType,
            answers: new Array(questions.length).fill(null),
            startedAt: now, expiresAt: now + TEST_DURATION_MS, currentIndex: 0,
          },
        });
        return id;
      },
      answerQuestion: (questionIndex, answerIndex) => {
        const test = get().currentTest;
        if (!test || remainingSeconds(test.expiresAt) === 0 ||
          !Number.isInteger(questionIndex) || !Number.isInteger(answerIndex)) return;
        const question = test.questions[questionIndex];
        if (!question || answerIndex < 0 || answerIndex >= question.options.length || test.answers[questionIndex] !== null) return;
        const answers = [...test.answers];
        answers[questionIndex] = answerIndex;
        set({ currentTest: { ...test, answers } });
      },
      setQuestionIndex: (index) => {
        const test = get().currentTest;
        if (!test || !Number.isInteger(index) || index < 0 || index >= test.questions.length) return;
        set({ currentTest: { ...test, currentIndex: index } });
      },
      submitTest: (id) => {
        const { currentTest, testHistory, gamification } = get();
        // Timeout and button presses can arrive together; award each session once.
        if (!currentTest || (id && currentTest.id !== id)) return testHistory.find((result) => result.id === id) ?? null;
        const result = scoreTest(currentTest);
        set({
          testHistory: [result, ...testHistory].slice(0, MAX_HISTORY),
          currentTest: null,
          gamification: { ...gamification, xp: gamification.xp + (result.score >= PRACTICE_TARGET ? 60 : 30) },
        });
        return result;
      },
      abandonTest: () => set({ currentTest: null }),
      clearHistory: () => set({ testHistory: [] }),
      resetProgress: async () => {
        set({
          testHistory: [], currentTest: null, completedModules: [],
          gamification: { xp: 0, streak: 0, badges: [], lastActiveDate: null },
        });
        return persistConfirmedReset(STORAGE_KEY, JSON.stringify({
          state: normalizeSavedState(get()), version: STORAGE_VERSION,
        }));
      },
      completeModule: (id) => {
        const module = motorcycleModules.modules.find((item) => item.id === id);
        const { completedModules, gamification } = get();
        if (!module || completedModules.includes(id)) return;
        set({
          completedModules: [...completedModules, id],
          gamification: { ...gamification, xp: gamification.xp + module.xp },
        });
      },
      completeDailyCheckIn: () => {
        const { gamification } = get();
        const today = localDateKey();
        const diff = gamification.lastActiveDate ? calendarDayDifference(today, gamification.lastActiveDate) : Infinity;
        if (diff <= 0) return;
        const streak = diff === 1 ? gamification.streak + 1 : 1;
        const badges = [...gamification.badges];
        if (streak >= 3 && !badges.includes('Streak 3')) badges.push('Streak 3');
        if (streak >= 7 && !badges.includes('Road Legend')) badges.push('Road Legend');
        set({ gamification: { xp: gamification.xp + 25, streak, badges, lastActiveDate: today } });
      },
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      storage: createJSONStorage<SavedState>(() => storage),
      skipHydration: true,
      migrate: (value) => normalizeSavedState(value),
      merge: (value, state) => ({ ...state, ...normalizeSavedState(value) }),
      onRehydrateStorage: (state) => (_saved, error) => {
        if (error) markStorageUnavailable();
        state.setHasHydrated(true);
      },
      partialize: (state) => ({
        onboardingCompleted: state.onboardingCompleted, userProfile: state.userProfile,
        selectedVehicleType: state.selectedVehicleType, testHistory: state.testHistory,
        currentTest: state.currentTest, gamification: state.gamification,
        completedModules: state.completedModules,
      }),
    },
  ),
);

let hydration: Promise<void> | undefined;
export function hydrateApp(): Promise<void> {
  hydration ??= Promise.resolve(useAppStore.persist.rehydrate());
  return hydration;
}
