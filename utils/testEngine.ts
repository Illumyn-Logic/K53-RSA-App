import questionsData from '@/data/questions.json';
import categoriesData from '@/data/categories.json';
import signQuestions from '@/data/signQuestions.json';
import { getRoadSign } from '@/data/roadSigns';
import type { CurrentTest, Question, TestResult, VehicleType } from '@/types/models';

export const PRACTICE_TARGET = 80;
export const TEST_DURATION_MS = 30 * 60 * 1000;
export const MAX_HISTORY = 100;
export const questionBank: Question[] = [...questionsData.questions, ...signQuestions.questions];

export function isVehicleType(value: unknown): value is VehicleType {
  return value === 'code8' || value === 'code10' || value === 'code1';
}

export function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== 'object') return false;
  const q = value as Question;
  return typeof q.id === 'string' && q.id.length > 0 &&
    categoriesData.categories.some((category) => category.id === q.category) &&
    typeof q.question === 'string' && q.question.trim().length > 0 &&
    Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 8 &&
    q.options.every((option) => typeof option === 'string' && option.trim().length > 0) &&
    Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer < q.options.length &&
    typeof q.explanation === 'string' && q.explanation.trim().length > 0 &&
    (q.signId === undefined || (q.category === 'road_signs' && typeof q.signId === 'string' && !!getRoadSign(q.signId)));
}

export function getQuestionPool(category: string): Question[] {
  return questionBank.filter((question) => category === 'all' || question.category === category);
}

export function getQuestions(category: string, count: number): Question[] {
  if (!Number.isSafeInteger(count) || count <= 0) return [];
  const pool = [...getQuestionPool(category)];
  // Fisher-Yates avoids the bias and unstable comparator of random sorting.
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export function categoryName(id: string): string {
  return id === 'all' ? 'Mixed practice' : categoriesData.categories.find((c) => c.id === id)?.name ?? id;
}

export function remainingSeconds(expiresAt: number, now = Date.now()): number {
  return Math.max(0, Math.ceil((expiresAt - now) / 1000));
}

export function scoreTest(test: CurrentTest, now = Date.now()): TestResult {
  if (test.questions.length === 0) throw new Error('Cannot score an empty practice set');
  const correctAnswers = test.questions.filter((q, i) => test.answers[i] === q.correctAnswer).length;
  const weakAreas = [...new Set(test.questions.filter((q, i) => test.answers[i] !== q.correctAnswer).map((q) => q.category))];
  return {
    id: test.id,
    date: new Date(now).toISOString(),
    category: test.category,
    totalQuestions: test.questions.length,
    correctAnswers,
    score: Math.round(correctAnswers / test.questions.length * 100),
    vehicleType: test.vehicleType,
    weakAreas,
    durationSeconds: Math.max(0, Math.floor((Math.min(now, test.expiresAt) - test.startedAt) / 1000)),
    questions: test.questions,
    answers: test.answers,
  };
}
