import { getLearningPath } from '@/utils/learningPath';
import type { TestResult } from '@/types/models';
import { questionBank } from '@/utils/testEngine';
import { roadRuleLessons } from '@/data/roadRules';
import { roadSigns } from '@/data/roadSigns';

function result(category: string, correctAnswers: number, totalQuestions = 3): TestResult {
  return { id: `${category}-${correctAnswers}-${totalQuestions}`, category, correctAnswers, totalQuestions, score: Math.round(correctAnswers / totalQuestions * 100), vehicleType: 'code8', date: '2026-11-22T08:00:00Z' };
}

test('a new learner starts with signs and has no invented scores', () => {
  const path = getLearningPath([]);
  expect(path.topics.map((topic) => topic.id)).toEqual(['road_signs', 'road_rules', 'vehicle_controls']);
  expect(path.topics.every((topic) => topic.score === null)).toBe(true);
  expect(path.nextTopic?.id).toBe('road_signs');
  expect(path.practisedCount).toBe(0);
  expect(path.noteCount).toBe(questionBank.filter((question) => question.category === 'vehicle_controls').length);
  expect(path.lessonCount).toBe(roadRuleLessons.length);
  expect(path.signCount).toBe(roadSigns.length);
});

test('an actual zero score counts as practice and the next untried topic is recommended', () => {
  const path = getLearningPath([result('road_signs', 0)]);
  expect(path.topics[0].score).toBe(0);
  expect(path.practisedCount).toBe(1);
  expect(path.nextTopic?.id).toBe('road_rules');
});

test('after all topics are attempted the weakest topic is recommended without changing history', () => {
  const history = [result('road_signs', 2), result('road_rules', 1), result('vehicle_controls', 2, 2)];
  const before = JSON.stringify(history);
  const path = getLearningPath(history);
  expect(path.practisedCount).toBe(3);
  expect(path.nextTopic?.id).toBe('road_rules');
  expect(JSON.stringify(history)).toBe(before);
});

test('scores reflect combined question counts rather than an average of test percentages', () => {
  const path = getLearningPath([result('road_signs', 1, 1), result('road_signs', 0, 3)]);
  expect(path.topics[0].score).toBe(25);
});
