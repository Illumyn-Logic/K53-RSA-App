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
  expiresAt: number;
  currentIndex: number;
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
};
export type GamificationState = {
  xp: number;
  streak: number;
  badges: string[];
  lastActiveDate: string | null;
};
