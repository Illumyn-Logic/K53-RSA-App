import { guidedCompletionXP, isFullyAnswered, performanceStars, practiceCompletionXP, PRACTICE_COMPLETION_XP, PRACTICE_TARGET_XP } from '@/utils/practiceRewards';
import { questionBank, TEST_DURATION_MS } from '@/utils/testEngine';
import type { CurrentTest } from '@/types/models';

const attempt = (): CurrentTest => ({
  id: 'synthetic-reward-attempt', questions: questionBank.slice(0, 2), answers: [0, 0],
  category: 'all', vehicleType: 'code8', currentIndex: 0, startedAt: 0, expiresAt: TEST_DURATION_MS,
});

test('complete short sets can earn points without meeting the five-question daily minimum', () => {
  expect(practiceCompletionXP(attempt(), 0)).toBe(PRACTICE_COMPLETION_XP);
  expect(practiceCompletionXP(attempt(), 79)).toBe(PRACTICE_COMPLETION_XP);
  expect(practiceCompletionXP(attempt(), 80)).toBe(PRACTICE_TARGET_XP);
});

test.each([
  [], [0], [0, null], [0, -1], [0, 999], [0, 0.5], [0, 0, 0],
].map((answers) => ({ answers })))('incomplete or invalid answers $answers cannot earn completion XP', ({ answers }) => {
  const test = { ...attempt(), answers };
  expect(isFullyAnswered(test)).toBe(false);
  expect(practiceCompletionXP(test, 100)).toBe(0);
});

test('an empty question set never counts as complete', () => {
  expect(isFullyAnswered({ ...attempt(), questions: [], answers: [] })).toBe(false);
});

test.each([[1, 1, 10], [2, 1, 15], [3, 2, 25], [5, 3, 40], [5, 5, 50], [10, 8, 90]])(
  'guided first completion with %i questions and %i correct earns %i XP', (count, correct, xp) => {
    const questions = questionBank.slice(0, count);
    const test = { ...attempt(), questions, answers: questions.map((q, i) => i < correct ? q.correctAnswer : (q.correctAnswer + 1) % q.options.length) };
    expect(guidedCompletionXP(test)).toBe(xp);
    expect(guidedCompletionXP({ ...test, answers: [...test.answers.slice(0, -1), null] })).toBe(0);
  },
);
test.each([[0, 1], [59, 1], [60, 2], [79, 2], [80, 3], [100, 3]])('a completed score of %i earns %i stars', (score, stars) => {
  expect(performanceStars(score)).toBe(stars);
});
