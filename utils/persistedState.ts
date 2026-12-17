import modules from '@/data/motorcycleModules.json';
import type { CurrentTest, DailyLearningActivity, GamificationState, QuickPlayPerformance, TestResult, UserProfile, VehicleType } from '@/types/models';
import { normalizeQuickPlayPerformance } from '@/utils/quickPlayPerformance';
import { isQuestion, isVehicleType, MAX_HISTORY, TEST_DURATION_MS } from '@/utils/testEngine';
import { guidedLevelForAttempt, isGuidedLevelSnapshot } from '@/utils/quickPlayPath';
import type { ExamState } from '@/types/assessments';
import { normalizeExamState } from '@/utils/examPersistence';

export type SavedState = ExamState & {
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
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const nonnegativeInteger = (value: unknown, fallback = 0): number =>
  Number.isSafeInteger(value) && (value as number) >= 0 ? value as number : fallback;
const strings = (value: unknown): string[] =>
  Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === 'string'))].slice(0, 100) : [];

function validResult(value: unknown): value is TestResult {
  if (!isRecord(value)) return false;
  return typeof value.id === 'string' && typeof value.date === 'string' &&
    Number.isFinite(Date.parse(value.date)) && typeof value.category === 'string' &&
    isVehicleType(value.vehicleType) && Number.isSafeInteger(value.totalQuestions) &&
    (value.totalQuestions as number) > 0 && (value.totalQuestions as number) <= 100 &&
    Number.isSafeInteger(value.correctAnswers) && (value.correctAnswers as number) >= 0 &&
    (value.correctAnswers as number) <= (value.totalQuestions as number) &&
    value.score === Math.round((value.correctAnswers as number) / (value.totalQuestions as number) * 100);
}

export function normalizeCurrentTest(value: unknown): CurrentTest | null {
  const questions = isRecord(value) ? value.questions : undefined;
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id ||
      !Array.isArray(questions) || !questions.length || questions.length > 100 ||
      !questions.every(isQuestion) ||
      new Set(questions.map((q) => q.id)).size !== questions.length ||
      !Array.isArray(value.answers) || value.answers.length !== questions.length ||
      !value.answers.every((answer, index) => answer === null ||
        (Number.isInteger(answer) && answer >= 0 && answer < questions[index].options.length)) ||
      typeof value.category !== 'string' || !isVehicleType(value.vehicleType) ||
      !Number.isFinite(value.startedAt) || !(
        (Number.isFinite(value.expiresAt) && (value.expiresAt as number) - (value.startedAt as number) === TEST_DURATION_MS) ||
        (value.expiresAt === null && value.guidedRewardPolicy === 'guided-performance-v1' &&
          typeof value.guidedLevelId === 'string' && isGuidedLevelSnapshot(value.guidedLevelSnapshot, value.guidedLevelId, questions))
      )) return null;
  const test: CurrentTest = {
    id: value.id, category: value.category, vehicleType: value.vehicleType,
    questions: questions, answers: value.answers,
    startedAt: value.startedAt as number, expiresAt: value.expiresAt as number | null,
    currentIndex: Math.min(nonnegativeInteger(value.currentIndex), questions.length - 1),
  };
  if (typeof value.guidedLevelId === 'string' && isGuidedLevelSnapshot(value.guidedLevelSnapshot, value.guidedLevelId, questions)) {
    // A newer catalogue must not invalidate or relabel an older version's saved attempt.
    test.guidedLevelId = value.guidedLevelId;
    test.guidedLevelSnapshot = value.guidedLevelSnapshot;
  } else if (typeof value.guidedLevelId === 'string' && guidedLevelForAttempt({ ...test, guidedLevelId: value.guidedLevelId })) {
    test.guidedLevelId = value.guidedLevelId;
  }
  if (test.guidedLevelId && value.guidedRewardPolicy === 'guided-performance-v1') test.guidedRewardPolicy = value.guidedRewardPolicy;
  return test;
}

export function normalizeSavedState(value: unknown): SavedState {
  const state = isRecord(value) ? value : {};
  const game = isRecord(state.gamification) ? state.gamification : {};
  const history = Array.isArray(state.testHistory) ? state.testHistory.filter(validResult) : [];
  const activity = isRecord(state.dailyLearningActivity) ? state.dailyLearningActivity : {};
  const completedQuickPlayLevels = Array.isArray(state.completedQuickPlayLevels)
    ? [...new Set(state.completedQuickPlayLevels.filter((id): id is string => typeof id === 'string' && /^qp-[a-zA-Z0-9_-]+$/.test(id)))] : [];
  const quickPlayPerformance = normalizeQuickPlayPerformance(state.quickPlayPerformance, history.slice(0, MAX_HISTORY));
  const levelIds = Array.isArray(activity.levelIds) ? [...new Set(activity.levelIds.filter((id): id is string =>
    typeof id === 'string' && completedQuickPlayLevels.includes(id) &&
    Object.values(quickPlayPerformance).some(level => level.levelId === id)))] : [];
  return {
    ...normalizeExamState(state),
    onboardingCompleted: state.onboardingCompleted === true,
    // Older installations completed onboarding before profile selection existed.
    userProfile: state.userProfile === 'driver' ? 'driver' :
      state.userProfile === 'learner' || state.onboardingCompleted === true ? 'learner' : null,
    selectedVehicleType: isVehicleType(state.selectedVehicleType) ? state.selectedVehicleType : 'code8',
    testHistory: history.filter((result, index) => history.findIndex((item) => item.id === result.id) === index).slice(0, MAX_HISTORY).map((result) => {
      const questions = Array.isArray(result.questions) &&
        result.questions.length === result.totalQuestions && result.questions.every(isQuestion) ? result.questions : undefined;
      const answers = questions && Array.isArray(result.answers) && result.answers.length === questions.length &&
        result.answers.every((a, i) => a === null || (Number.isInteger(a) && a >= 0 && a < questions[i].options.length)) ? result.answers : undefined;
      const guidedLevelSnapshot = answers && isGuidedLevelSnapshot(result.guidedLevelSnapshot, result.guidedLevelId, questions!)
        ? result.guidedLevelSnapshot : undefined;
      return { ...result, guidedLevelSnapshot, weakAreas: strings(result.weakAreas), durationSeconds: Number.isSafeInteger(result.durationSeconds) && result.durationSeconds! >= 0 ? result.durationSeconds : undefined, questions: answers ? questions : undefined, answers };
    }),
    currentTest: normalizeCurrentTest(state.currentTest),
    dailyLearningActivity: {
      date: typeof activity.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(activity.date) && Number.isFinite(Date.parse(activity.date)) ? activity.date : null,
      levelIds,
      questionCount: levelIds.reduce((count, id) => count + Object.values(quickPlayPerformance).find(level => level.levelId === id)!.firstResult.totalQuestions, 0),
    },
    quickPlayPerformance,
    completedModules: strings(state.completedModules).filter((id) => modules.modules.some((module) => module.id === id)),
    // Keep future/archived stable IDs even if this app version lacks their catalogue.
    // No 100-result cap: a growing learning path must not forget earlier awards.
    completedQuickPlayLevels,
    gamification: {
      xp: nonnegativeInteger(game.xp), streak: nonnegativeInteger(game.streak),
      badges: strings(game.badges),
      lastActiveDate: typeof game.lastActiveDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(game.lastActiveDate) &&
        Number.isFinite(Date.parse(game.lastActiveDate)) ? game.lastActiveDate : null,
    },
  };
}
