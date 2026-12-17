import { practiceQuestionReview } from '@/utils/practiceReview';
import { questionBank } from '@/utils/testEngine';
import type { Question, TestResult } from '@/types/models';

const question = questionBank[0];
const result = (id: string, answer: number | null, q: Question = question): TestResult => ({
  id, date: '2026-12-16T10:00:00Z', category: 'all', totalQuestions: 1,
  correctAnswers: answer === q.correctAnswer ? 1 : 0, score: answer === q.correctAnswer ? 100 : 0,
  vehicleType: 'code8', questions: [q], answers: [answer],
});

test('a corrected answer preserves the earlier mistake, including same-timestamp submissions', () => {
  const wrong = result('first', 1);
  const correct = result('latest', question.correctAnswer);
  expect(practiceQuestionReview([correct, wrong])).toEqual([expect.objectContaining({
    previouslyIncorrect: true, latestCorrect: true, latestAttemptId: 'latest',
  })]);
  expect(wrong.answers).toEqual([1]);
  expect(practiceQuestionReview([result('third', 1), correct, wrong])[0].latestCorrect).toBe(false);
});

test('unanswered and unavailable snapshots create no invented mistake or correction', () => {
  expect(practiceQuestionReview([result('unanswered', null), { ...result('old', 1), questions: undefined, answers: undefined }])).toEqual([]);
  expect(practiceQuestionReview([])).toEqual([]);
});

test('changed question content cannot erase mistakes against an older snapshot', () => {
  const revised = { ...question, question: 'Different synthetic question version' };
  const review = practiceQuestionReview([result('new', revised.correctAnswer, revised), result('old', 1)]);
  expect(review).toHaveLength(2);
  expect(review.find(item => item.latestAttemptId === 'old')).toMatchObject({ previouslyIncorrect: true, latestCorrect: false });
});
