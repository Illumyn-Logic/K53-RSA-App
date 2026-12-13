import modules from '@/data/motorcycleModules.json';
import type { CurrentTest, GamificationState, TestResult, UserProfile, VehicleType } from '@/types/models';
import { isQuestion, isVehicleType, MAX_HISTORY, TEST_DURATION_MS } from '@/utils/testEngine';

export type SavedState = {
  onboardingCompleted: boolean;
  userProfile: UserProfile | null;
  selectedVehicleType: VehicleType;
  testHistory: TestResult[];
  currentTest: CurrentTest | null;
  gamification: GamificationState;
  completedModules: string[];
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
      !Number.isFinite(value.startedAt) || !Number.isFinite(value.expiresAt) ||
      (value.expiresAt as number) - (value.startedAt as number) !== TEST_DURATION_MS) return null;
  return {
    id: value.id, category: value.category, vehicleType: value.vehicleType,
    questions: questions, answers: value.answers,
    startedAt: value.startedAt as number, expiresAt: value.expiresAt as number,
    currentIndex: Math.min(nonnegativeInteger(value.currentIndex), questions.length - 1),
  };
}

export function normalizeSavedState(value: unknown): SavedState {
  const state = isRecord(value) ? value : {};
  const game = isRecord(state.gamification) ? state.gamification : {};
  const history = Array.isArray(state.testHistory) ? state.testHistory.filter(validResult) : [];
  return {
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
      return { ...result, weakAreas: strings(result.weakAreas), durationSeconds: Number.isSafeInteger(result.durationSeconds) && result.durationSeconds! >= 0 ? result.durationSeconds : undefined, questions: answers ? questions : undefined, answers };
    }),
    currentTest: normalizeCurrentTest(state.currentTest),
    completedModules: strings(state.completedModules).filter((id) => modules.modules.some((module) => module.id === id)),
    gamification: {
      xp: nonnegativeInteger(game.xp), streak: nonnegativeInteger(game.streak),
      badges: strings(game.badges),
      lastActiveDate: typeof game.lastActiveDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(game.lastActiveDate) &&
        Number.isFinite(Date.parse(game.lastActiveDate)) ? game.lastActiveDate : null,
    },
  };
}
