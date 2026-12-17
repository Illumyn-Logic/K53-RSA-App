import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { storage, markStorageUnavailable, persistConfirmedReset } from '@/utils/storage';
import { normalizeSavedState, type SavedState } from '@/utils/persistedState';
import { rewardDailyActivity } from '@/utils/dailyActivity';
import { guidedCompletionXP, isFullyAnswered, practiceCompletionXP } from '@/utils/practiceRewards';
import { recordGuidedPerformance } from '@/utils/quickPlayPerformance';
import { getQuickPlayLevel, guidedLevelForAttempt, levelAcceptsQuestions, nextQuickPlayLevel, snapshotForLevel } from '@/utils/quickPlayPath';
import { isQuestion, isVehicleType, MAX_HISTORY, scoreTest, TEST_DURATION_MS } from '@/utils/testEngine';
import type { CurrentTest, DailyLearningActivity, GamificationState, Question, QuickPlayPerformance, TestResult, UserProfile, VehicleType } from '@/types/models';
import motorcycleModules from '@/data/motorcycleModules.json';
import type { ExamAttempt, ExamResult, ExamState, LearnerCode } from '@/types/assessments';
import { canRecordAnswer } from '@/utils/assessmentCore';
import { canAnswerExam, createExamAttempt, examKey, scoreExam } from '@/utils/examEngine';
import { getExamSet } from '@/data/examCatalogue';
import { resolveExamMedia } from '@/data/examMedia';
export type { Question, TestResult, VehicleType, GamificationState, UserProfile } from '@/types/models';

const STORAGE_KEY = 'k53-app-store';
const STORAGE_VERSION = 2;

type AppState = ExamState & {
  hasHydrated: boolean;
  onboardingCompleted: boolean;
  userProfile: UserProfile | null;
  selectedVehicleType: VehicleType;
  testHistory: TestResult[];
  currentTest: CurrentTest | null;
  gamification: GamificationState;
  completedModules: string[];
  completedQuickPlayLevels: string[];
  dailyLearningActivity: DailyLearningActivity;
  quickPlayPerformance: Record<string, QuickPlayPerformance>;
  demoAttempt: ExamAttempt | null;
  demoResult: ExamResult | null;
  startExam: (setId: string, version: string, learnerCode: LearnerCode) => string;
  answerExam: (id: string, index: number, answer: number) => void;
  navigateExam: (id: string, index: number) => void;
  submitExam: (id: string) => ExamResult | null;
  abandonExam: (id: string) => void;
  setHasHydrated: (ready: boolean) => void;
  setOnboardingCompleted: (completed: boolean) => void;
  setUserProfile: (profile: UserProfile) => void;
  setVehicleType: (type: VehicleType) => void;
  startTest: (category: string, questions: Question[], vehicleType?: VehicleType, guidedLevelId?: string) => string;
  answerQuestion: (questionIndex: number, answerIndex: number) => void;
  setQuestionIndex: (index: number) => void;
  submitTest: (id?: string) => TestResult | null;
  abandonTest: () => void;
  clearHistory: () => void;
  resetProgress: () => Promise<boolean>;
  completeModule: (id: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...normalizeSavedState(null),
      hasHydrated: false,
      demoAttempt: null,
      demoResult: null,
      startExam: (setId, version, learnerCode) => {
        const setDefinition = getExamSet(setId, version);
        if (!setDefinition) throw new Error('This examination is awaiting content review.');
        if (!setDefinition.learnerCodes.includes(learnerCode)) throw new Error('Choose a paper for your examination code.');
        const previous = get().mockAttempts[examKey(setId, version)];
        if (previous && previous.learnerCode !== learnerCode) throw new Error('Resume this paper using its original examination code, or restart it.');
        if (previous) return previous.id; // Explicit abandonment is required for a restart.
        const vehicleType = learnerCode === 1 ? 'code1' : learnerCode === 2 ? 'code8' : 'code10';
        const attempt = createExamAttempt(setDefinition, vehicleType, learnerCode, media => resolveExamMedia(media) !== undefined, __DEV__);
        if (attempt.set.mode === 'demo') set({ demoAttempt: attempt, demoResult: null });
        else set({ mockAttempts: { ...get().mockAttempts, [examKey(setId, version)]: attempt } });
        return attempt.id;
      },
      answerExam: (id, index, answer) => {
        const { demoAttempt, mockAttempts } = get();
        const attempt = demoAttempt?.id === id ? demoAttempt : Object.values(mockAttempts).find(a => a.id === id);
        if (!attempt || get().submittedMockIds.includes(id) || !canAnswerExam(attempt, index, answer) || (attempt.set.publication === 'development-preview' && !__DEV__)) return;
        const answers = [...attempt.answers]; answers[index] = answer;
        const updated = { ...attempt, answers };
        if (attempt.set.mode === 'demo') set({ demoAttempt: updated });
        else set({ mockAttempts: { ...mockAttempts, [examKey(attempt.set.id, attempt.set.version)]: updated } });
      },
      navigateExam: (id, index) => {
        const { demoAttempt, mockAttempts } = get();
        const attempt = demoAttempt?.id === id ? demoAttempt : Object.values(mockAttempts).find(a => a.id === id);
        if (!attempt || !Number.isInteger(index) || index < 0 || index >= attempt.set.questions.length) return;
        const updated = { ...attempt, currentIndex: index };
        if (attempt.set.mode === 'demo') set({ demoAttempt: updated });
        else set({ mockAttempts: { ...mockAttempts, [examKey(attempt.set.id, attempt.set.version)]: updated } });
      },
      submitExam: (id) => {
        const { mockHistory, submittedMockIds, mockAttempts, demoAttempt, demoResult } = get();
        const retained = mockHistory.find(result => result.id === id) ?? (demoResult?.id === id ? demoResult : null);
        if (retained) {
          if (Object.values(mockAttempts).some(attempt => attempt.id === id)) {
            set({ mockAttempts: Object.fromEntries(Object.entries(mockAttempts).filter(([, attempt]) => attempt.id !== id)) });
          }
          return retained;
        }
        const attempt = demoAttempt?.id === id ? demoAttempt : Object.values(mockAttempts).find(a => a.id === id);
        if (!attempt || (attempt.set.publication === 'development-preview' && !__DEV__)) return null;
        const key = examKey(attempt.set.id, attempt.set.version);
        const active = { ...mockAttempts }; delete active[key];
        if (submittedMockIds.includes(id)) { set({ mockAttempts: active }); return null; }
        const result = scoreExam(attempt);
        if (attempt.set.mode === 'demo') set({ demoAttempt: null, demoResult: result });
        else set({ mockAttempts: active, mockHistory: [result, ...mockHistory].slice(0, 100), submittedMockIds: [...submittedMockIds, id] });
        return result;
      },
      abandonExam: (id) => {
        if (get().demoAttempt?.id === id) { set({ demoAttempt: null, demoResult: null }); return; }
        const mockAttempts = Object.fromEntries(Object.entries(get().mockAttempts).filter(([, attempt]) => attempt.id !== id));
        set({ mockAttempts });
      },
      setHasHydrated: (ready) => set({ hasHydrated: ready }),
      setOnboardingCompleted: (completed) => set({ onboardingCompleted: completed }),
      setUserProfile: (profile) => set({ userProfile: profile }),
      setVehicleType: (type) => set({ selectedVehicleType: type }),
      startTest: (category, questions, vehicleType = get().selectedVehicleType, guidedLevelId) => {
        if (!isVehicleType(vehicleType) || !questions.length || questions.length > 100 || !questions.every(isQuestion) ||
          new Set(questions.map((q) => q.id)).size !== questions.length ||
          questions.some((q) => category !== 'all' && q.category !== category)) {
          throw new Error('Choose a category with available practice questions');
        }
        if (guidedLevelId !== undefined) {
          const level = getQuickPlayLevel(guidedLevelId);
          const completed = get().completedQuickPlayLevels;
          if (!level || level.category !== category || !levelAcceptsQuestions(level, questions) ||
              (!completed.includes(level.id) && nextQuickPlayLevel(completed)?.id !== level.id)) {
            throw new Error('Complete the current guided level before starting the next one');
          }
        }
        const now = Date.now();
        const level = getQuickPlayLevel(guidedLevelId);
        const guidedLevelSnapshot = level ? snapshotForLevel(level) : undefined;
        const id = now.toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        set({
          currentTest: {
            id, questions, category, vehicleType,
            answers: new Array(questions.length).fill(null),
            startedAt: now, expiresAt: level && !level.legacy ? null : now + TEST_DURATION_MS, currentIndex: 0,
            ...(guidedLevelId ? { guidedLevelId } : {}),
            ...(guidedLevelSnapshot ? { guidedLevelSnapshot } : {}),
            ...(level && !level.legacy ? { guidedRewardPolicy: 'guided-performance-v1' as const } : {}),
          },
        });
        return id;
      },
      answerQuestion: (questionIndex, answerIndex) => {
        const test = get().currentTest;
        if (!test || !canRecordAnswer(test, questionIndex, answerIndex, false)) return;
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
        const { currentTest, testHistory, gamification, completedQuickPlayLevels, dailyLearningActivity, quickPlayPerformance } = get();
        // Timeout and button presses can arrive together; award each session once.
        if (!currentTest || (id && currentTest.id !== id)) return testHistory.find((result) => result.id === id) ?? null;
        const alreadySubmitted = testHistory.find((result) => result.id === currentTest.id);
        if (alreadySubmitted) {
          set({ currentTest: null });
          return alreadySubmitted;
        }
        if (Object.values(quickPlayPerformance).some(level => level.attemptIds.includes(currentTest.id))) {
          set({ currentTest: null });
          return null;
        }
        const result = scoreTest(currentTest);
        const level = guidedLevelForAttempt(currentTest);
        const firstCompletion = !!level && !completedQuickPlayLevels.includes(level.id) && isFullyAnswered(currentTest);
        // Unrecognized historical versions keep their result, but must never turn into
        // free-practice rewards or reinterpret an old completion as a new achievement.
        const completionXP = currentTest.guidedLevelId && (!level || completedQuickPlayLevels.includes(level.id))
          ? 0 : currentTest.guidedRewardPolicy === 'guided-performance-v1'
            ? guidedCompletionXP(currentTest) : practiceCompletionXP(currentTest, result.score);
        const daily = rewardDailyActivity({ ...gamification, xp: gamification.xp + completionXP }, dailyLearningActivity,
          currentTest, firstCompletion && level?.availability === 'available', new Date(result.date));
        set({
          testHistory: [result, ...testHistory].slice(0, MAX_HISTORY),
          currentTest: null,
          completedQuickPlayLevels: firstCompletion ? [...completedQuickPlayLevels, level.id] : completedQuickPlayLevels,
          ...daily,
          quickPlayPerformance: recordGuidedPerformance(quickPlayPerformance, result),
        });
        return result;
      },
      abandonTest: () => set({ currentTest: null }),
      clearHistory: () => set({ testHistory: [] }),
      resetProgress: async () => {
        set({
          testHistory: [], currentTest: null, completedModules: [], completedQuickPlayLevels: [],
          dailyLearningActivity: { date: null, levelIds: [], questionCount: 0 }, quickPlayPerformance: {},
          mockAttempts: {}, mockHistory: [], submittedMockIds: [], demoAttempt: null, demoResult: null,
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
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      storage: createJSONStorage<SavedState>(() => storage),
      skipHydration: true,
      migrate: (value) => normalizeSavedState(value),
      merge: (value, state) => ({ ...state, ...normalizeSavedState(value), demoAttempt: null, demoResult: null }),
      onRehydrateStorage: (state) => (_saved, error) => {
        if (error) markStorageUnavailable();
        state.setHasHydrated(true);
      },
      partialize: (state) => ({
        onboardingCompleted: state.onboardingCompleted, userProfile: state.userProfile,
        selectedVehicleType: state.selectedVehicleType, testHistory: state.testHistory,
        currentTest: state.currentTest, gamification: state.gamification,
        completedModules: state.completedModules,
        completedQuickPlayLevels: state.completedQuickPlayLevels,
        dailyLearningActivity: state.dailyLearningActivity, quickPlayPerformance: state.quickPlayPerformance,
        mockAttempts: state.mockAttempts, mockHistory: state.mockHistory, submittedMockIds: state.submittedMockIds,
      }),
    },
  ),
);

let hydration: Promise<void> | undefined;
export function hydrateApp(): Promise<void> {
  hydration ??= Promise.resolve(useAppStore.persist.rehydrate());
  return hydration;
}
