import categoriesData from '@/data/categories.json';
import type { TestResult, VehicleType } from '@/types/models';
import { categoryStats } from '@/utils/progress';
import { getQuestionPool } from '@/utils/testEngine';
import { roadRuleLessons } from '@/data/roadRules';
import { roadSigns } from '@/data/roadSigns';

export const learnerRoutes = [
  { id: 'code8', label: 'Light motor vehicle', shortLabel: 'Light vehicle', learnerCode: 'Code 2', drivingCode: 'Code 8 / B' },
  { id: 'code10', label: 'Heavy motor vehicle', shortLabel: 'Heavy vehicle', learnerCode: 'Code 3', drivingCode: 'Driving code depends on vehicle' },
  { id: 'code1', label: 'Motorcycle', shortLabel: 'Motorcycle', learnerCode: 'Code 1', drivingCode: 'Motorcycle' },
] satisfies { id: VehicleType; label: string; shortLabel: string; learnerCode: string; drivingCode: string }[];

const topicOrder = ['road_signs', 'road_rules', 'vehicle_controls'];
const topics = topicOrder.flatMap((id) => {
  const category = categoriesData.categories.find((item) => item.id === id);
  return category ? [{ ...category, name: id === 'road_signs' ? 'Road Signs, Signals & Markings' : category.name, questionCount: getQuestionPool(id).length, lessonCount: id === 'road_rules' ? roadRuleLessons.length : 0, signCount: id === 'road_signs' ? roadSigns.length : 0 }] : [];
});

export function getLearningPath(history: TestResult[]) {
  const stats = categoryStats(history);
  const learningTopics = topics.map((topic, index) => ({
    ...topic,
    step: index + 1,
    score: stats[topic.id]?.score ?? null,
  }));
  const availableTopics = learningTopics.filter((topic) => topic.questionCount > 0);
  const nextTopic = availableTopics.find((topic) => topic.score === null) ??
    [...availableTopics].sort((a, b) => (a.score ?? 0) - (b.score ?? 0))[0];
  return {
    topics: learningTopics,
    nextTopic,
    practisedCount: learningTopics.filter((topic) => topic.score !== null).length,
    noteCount: learningTopics.reduce((sum, topic) => sum + (topic.lessonCount || topic.signCount ? 0 : topic.questionCount), 0),
    lessonCount: learningTopics.reduce((sum, topic) => sum + topic.lessonCount, 0),
    signCount: learningTopics.reduce((sum, topic) => sum + topic.signCount, 0),
  };
}

export function getLearnerRoute(vehicle: VehicleType) {
  return learnerRoutes.find((route) => route.id === vehicle) ?? learnerRoutes[0];
}
