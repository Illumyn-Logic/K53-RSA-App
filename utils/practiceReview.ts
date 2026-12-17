import type { Question, TestResult } from '@/types/models';

export type QuestionReview = {
  questionId: string;
  question: Question;
  previouslyIncorrect: boolean;
  latestCorrect: boolean;
  latestAttemptId: string;
};

// Derived only from retained snapshots. Never infer lost history, mastery or XP.
// Questions changed in wording/options/answer are distinct review versions.
export function practiceQuestionReview(history: readonly TestResult[]): QuestionReview[] {
  const reviews = new Map<string, QuestionReview>();
  // History is newest first, including submissions within the same millisecond.
  const ordered = [...history].reverse().sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  for (const result of ordered) {
    result.questions?.forEach((question, index) => {
      const answer = result.answers?.[index];
      if (answer === undefined || answer === null) return;
      const key = JSON.stringify([question.id, question.question, question.options, question.correctAnswer, question.signId]);
      const previous = reviews.get(key);
      const correct = answer === question.correctAnswer;
      reviews.set(key, {
        questionId: question.id, question,
        previouslyIncorrect: previous?.previouslyIncorrect === true || !correct,
        latestCorrect: correct, latestAttemptId: result.id,
      });
    });
  }
  return [...reviews.values()];
}
