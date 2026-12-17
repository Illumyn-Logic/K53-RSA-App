import type { CurrentTest } from '@/types/models';
import { PRACTICE_TARGET } from '@/utils/testEngine';

// Free topic practice retains the legacy completion policy; guided rewards are separate.
export const PRACTICE_COMPLETION_XP = 30;
export const PRACTICE_TARGET_XP = 60;
export const GUIDED_COMPLETION_XP_PER_QUESTION = 5;
export const GUIDED_ACCURACY_XP_PER_CORRECT = 5;

export function guidedCompletionXP(test: CurrentTest): number {
  if (!isFullyAnswered(test)) return 0;
  const correct = test.questions.filter((question, i) => test.answers[i] === question.correctAnswer).length;
  return test.questions.length * GUIDED_COMPLETION_XP_PER_QUESTION + correct * GUIDED_ACCURACY_XP_PER_CORRECT;
}

export const performanceStars = (score: number): 1 | 2 | 3 => score >= 80 ? 3 : score >= 60 ? 2 : 1;

export function isFullyAnswered(test: CurrentTest): boolean {
  return test.questions.length > 0 && test.answers.length === test.questions.length &&
    test.questions.every((question, index) => {
      const answer = test.answers[index];
      return answer !== null && Number.isInteger(answer) && answer >= 0 && answer < question.options.length;
    });
}

export function practiceCompletionXP(test: CurrentTest, score: number): number {
  if (!isFullyAnswered(test)) return 0;
  return score >= PRACTICE_TARGET ? PRACTICE_TARGET_XP : PRACTICE_COMPLETION_XP;
}
