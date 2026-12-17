import type { GuidedLevelSnapshot } from '@/types/learningContent';

export type VehicleType = 'code8' | 'code10' | 'code1';
export type UserProfile = 'learner' | 'driver';
export type Question = {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  signId?: string;
};
export type CurrentTest = {
  id: string;
  questions: Question[];
  answers: (number | null)[];
  category: string;
  vehicleType: VehicleType;
  startedAt: number;
  expiresAt: number | null;
  currentIndex: number;
  guidedLevelId?: string;
  guidedLevelSnapshot?: GuidedLevelSnapshot;
  guidedRewardPolicy?: 'guided-performance-v1';
};
export type TestResult = {
  id: string;
  date: string;
  category: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  vehicleType: VehicleType;
  weakAreas?: string[];
  durationSeconds?: number;
  questions?: Question[];
  answers?: (number | null)[];
  guidedLevelId?: string;
  guidedLevelSnapshot?: GuidedLevelSnapshot;
  guidedRewardPolicy?: 'guided-performance-v1';
};
export type GamificationState = {
  xp: number;
  streak: number;
  badges: string[];
  lastActiveDate: string | null;
};
export type DailyLearningActivity = { date: string | null; levelIds: string[]; questionCount: number };
export type QuickPlayPerformance = {
  levelId: string;
  contentVersion: string;
  attemptIds: string[];
  firstResult: TestResult;
  latestResult: TestResult;
  bestResult: TestResult;
  historyBasis: 'recorded-since-tracking' | 'retained-history-and-new';
  questions: Record<string, {
    question: Question;
    latestAttemptId: string;
    latestAnswer: number;
    latestCorrect: boolean;
    firstMistake?: { attemptId: string; date: string; selectedAnswer: number; question: Question };
  }>;
};
