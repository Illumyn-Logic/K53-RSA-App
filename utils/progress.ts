import type { TestResult } from '@/types/models';

export function categoryStats(history: TestResult[]): Record<string, { answered: number; correct: number; score: number }> {
  const stats: Record<string, { answered: number; correct: number; score: number }> = {};
  const add = (category: string, answered: number, correct: number) => {
    const entry = stats[category] ?? { answered: 0, correct: 0, score: 0 };
    entry.answered += answered;
    entry.correct += correct;
    entry.score = Math.round(entry.correct / entry.answered * 100);
    stats[category] = entry;
  };
  history.forEach((result) => {
    if (result.questions && result.answers) {
      result.questions.forEach((q, i) => add(q.category, 1, result.answers?.[i] === q.correctAnswer ? 1 : 0));
    } else if (result.category !== 'all') {
      add(result.category, result.totalQuestions, result.correctAnswers);
    }
  });
  return stats;
}
