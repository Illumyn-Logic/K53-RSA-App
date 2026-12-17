import { getQuestions, getQuestionPool, isQuestion, questionBank, remainingSeconds, scoreTest, TEST_DURATION_MS } from '@/utils/testEngine';
import type { CurrentTest } from '@/types/models';
import categories from '@/data/categories.json';

describe('question selection and content integrity', () => {
  test('every published question has a valid answer and a unique id', () => {
    expect(questionBank.every(isQuestion)).toBe(true);
    expect(new Set(questionBank.map((q) => q.id)).size).toBe(questionBank.length);
    categories.categories.forEach((category) => {
      expect(getQuestionPool(category.id).length).toBeGreaterThan(0);
      expect(category.questionCount).toBe(getQuestionPool(category.id).length);
    });
  });
  test('the corrected urban speed-limit answer is 60 km/h', () => {
    const question = questionBank.find((q) => q.id === 'q002')!;
    expect(question.options[question.correctAnswer]).toBe('60 km/h');
  });
  test('unknown categories never fall back to unrelated questions', () => {
    expect(getQuestions('invalid', 10)).toEqual([]);
  });
  test.each([0, -1, NaN, Infinity, 1.5])('invalid count %s returns an empty set', (count) => {
    expect(getQuestions('road_rules', count)).toEqual([]);
  });
  test('selection stays in its category and caps the count', () => {
    const before = questionBank.map((q) => q.id);
    const selected = getQuestions('road_signs', 100);
    expect(selected).toHaveLength(getQuestionPool('road_signs').length);
    expect(selected.every((q) => q.category === 'road_signs')).toBe(true);
    expect(new Set(selected.map((q) => q.id)).size).toBe(selected.length);
    expect(questionBank.map((q) => q.id)).toEqual(before);
    expect(getQuestions('all', 5)).toHaveLength(5);
  });
});

describe('scoring and real-time deadlines', () => {
  const startedAt = new Date('2026-11-15T10:00:00Z').getTime();
  const questions = [questionBank[0], questionBank[3]];
  const session: CurrentTest & { expiresAt: number } = {
    id: 'session', category: 'all', questions, answers: [questions[0].correctAnswer, null],
    vehicleType: 'code1', startedAt, expiresAt: startedAt + TEST_DURATION_MS, currentIndex: 0,
  };
  test('unanswered questions count as incorrect and identify the actual topic', () => {
    const result = scoreTest(session, startedAt + 65000);
    expect(result).toMatchObject({ id: 'session', score: 50, correctAnswers: 1, totalQuestions: 2, weakAreas: ['road_signs'], durationSeconds: 65, vehicleType: 'code1' });
    expect(result.questions).toEqual(questions);
    expect(result.answers).toEqual(session.answers);
  });
  test('time spent is capped at the deadline', () => {
    expect(scoreTest(session, session.expiresAt + 999999).durationSeconds).toBe(1800);
    expect(remainingSeconds(session.expiresAt, session.expiresAt + 5000)).toBe(0);
    expect(remainingSeconds(session.expiresAt, session.expiresAt - 1500)).toBe(2);
  });
  test('empty sets cannot produce NaN results', () => {
    expect(() => scoreTest({ ...session, questions: [], answers: [] })).toThrow();
  });
});
