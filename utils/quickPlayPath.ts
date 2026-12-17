import { getQuestions, questionBank } from '@/utils/testEngine';
import type { CurrentTest, Question, TestResult } from '@/types/models';
import type { GuidedLevelSnapshot } from '@/types/learningContent';
import { isQuickPlayQuestionEligible } from '@/utils/learningContent';

export type KnowledgeArea = 'road_signs' | 'road_rules' | 'vehicle_controls';
export type QuickPlayChallenge = 'recognition' | 'recall' | 'reinforcement';

export type QuickPlayLevel = {
  id: string;
  contentVersion?: string;
  order?: number;
  title: string;
  description?: string;
  objective?: string;
  stage?: string;
  challenge?: QuickPlayChallenge;
  difficulty?: 'introductory';
  contentReviewStatus?: 'legacy-published-not-revalidated';
  insightIds?: readonly string[];
  knowledgeAreas?: readonly KnowledgeArea[];
  vehicleApplicability?: 'shared-foundation';
  prerequisiteIds?: readonly string[];
  revisitsEarlierQuestions?: boolean;
  availability?: 'available' | 'archived';
  rewardPolicy?: 'shared-practice-completion' | 'guided-performance-v1';
  legacy?: boolean;
  category: string;
  count: number;
  questionIds?: readonly string[];
};

// The active path uses fixed question references. Counts describe a short session, not difficulty.
export const quickPlayLevels: readonly QuickPlayLevel[] = ([
  {
    id: 'qp-v1-signs-1', contentVersion: '1', order: 1, availability: 'available', rewardPolicy: 'shared-practice-completion',
    stage: 'Foundation', title: 'Getting familiar',
    description: 'Begin with one familiar road-sign instruction.',
    objective: 'Recognise the action required by a stop sign.',
    challenge: 'recognition', knowledgeAreas: ['road_signs'], vehicleApplicability: 'shared-foundation',
    prerequisiteIds: [], category: 'road_signs', count: 1, questionIds: ['q006'],
  },
  {
    id: 'qp-v1-signs-2', contentVersion: '1', order: 2, availability: 'available', rewardPolicy: 'shared-practice-completion',
    stage: 'Foundation', title: 'Recognise sign messages',
    description: 'Compare two common sign shapes and their messages.',
    objective: 'Distinguish a regulatory message from a warning sign.',
    challenge: 'recognition', knowledgeAreas: ['road_signs'], vehicleApplicability: 'shared-foundation',
    prerequisiteIds: ['qp-v1-signs-1'], category: 'road_signs', count: 2, questionIds: ['q004', 'q005'],
  },
  {
    id: 'qp-v1-signs-3', contentVersion: '1', order: 3, availability: 'available', rewardPolicy: 'shared-practice-completion',
    stage: 'Foundation', title: 'Review sign foundations',
    description: 'Revisit the first sign concepts before connecting them to other road knowledge.',
    objective: 'Reinforce familiar sign recognition and stop-sign action.',
    challenge: 'reinforcement', knowledgeAreas: ['road_signs'], vehicleApplicability: 'shared-foundation',
    prerequisiteIds: ['qp-v1-signs-2'], revisitsEarlierQuestions: true,
    category: 'road_signs', count: 3, questionIds: ['q004', 'q005', 'q006'],
  },
  {
    id: 'qp-v1-rules-4', contentVersion: '1', order: 4, availability: 'available', rewardPolicy: 'shared-practice-completion',
    stage: 'Foundation', title: 'Connect signs and road rules',
    description: 'Revisit a sign instruction alongside introductory road-rule questions.',
    objective: 'Review stop-sign action, traffic-light meaning, a general speed limit and following distance.',
    challenge: 'reinforcement', knowledgeAreas: ['road_signs', 'road_rules'], vehicleApplicability: 'shared-foundation',
    prerequisiteIds: ['qp-v1-signs-3'], revisitsEarlierQuestions: true,
    category: 'all', count: 4, questionIds: ['q006', 'q001', 'q002', 'q003'],
  },
  {
    id: 'qp-v1-controls-5', contentVersion: '1', order: 5, availability: 'available', rewardPolicy: 'shared-practice-completion',
    stage: 'Foundation', title: 'Connect rules and controls',
    description: 'Bring introductory road-rule and vehicle-awareness questions together.',
    objective: 'Review traffic, speed and following-distance knowledge alongside mirror and indicator use.',
    challenge: 'reinforcement', knowledgeAreas: ['road_rules', 'vehicle_controls'], vehicleApplicability: 'shared-foundation',
    prerequisiteIds: ['qp-v1-rules-4'], revisitsEarlierQuestions: true,
    category: 'all', count: 5, questionIds: ['q001', 'q002', 'q003', 'q007', 'q008'],
  },
] satisfies QuickPlayLevel[]).map(level => ({ ...level, difficulty: 'introductory' as const,
  rewardPolicy: 'guided-performance-v1' as const,
  contentReviewStatus: 'legacy-published-not-revalidated' as const, insightIds: [],
}));

// Preserve recognition of saved results, completion IDs and in-flight attempts from the former
// random extended-review levels without offering them as new curated progression.
export const legacyQuickPlayLevels: readonly QuickPlayLevel[] = [7, 10, 15, 20, 30, 50].map((count) => ({
  id: `qp-v1-review-${count}`,
  title: `Extended review · ${count} questions`,
  category: 'all',
  count,
  availability: 'archived',
  legacy: true,
}));

export const getQuickPlayLevel = (id: string | undefined) =>
  [...quickPlayLevels, ...legacyQuickPlayLevels].find((level) => level.id === id);

export function levelAcceptsQuestions(level: QuickPlayLevel, questions: Question[]): boolean {
  return questions.length === level.count && new Set(questions.map(q => q.id)).size === questions.length &&
    (level.legacy === true || questions.every(isQuickPlayQuestionEligible)) &&
    (!level.questionIds || (level.questionIds.length === questions.length &&
      level.questionIds.every((id, index) => questions[index].id === id))) &&
    questions.every(q => (level.questionIds ? level.questionIds.includes(q.id) : questionBank.some(known => known.id === q.id)) &&
      (level.category === 'all' || q.category === level.category));
}

export function questionsForLevel(level: QuickPlayLevel): Question[] {
  if (!level.legacy && !level.questionIds) return [];
  const questions = level.questionIds
    ? level.questionIds.map(id => questionBank.find(q => q.id === id)).filter((q): q is Question => !!q)
    : getQuestions(level.category, level.count);
  return levelAcceptsQuestions(level, questions) ? questions : [];
}

export function questionsForReplay(level: QuickPlayLevel, history: readonly TestResult[]): Question[] {
  if (!level.legacy) return questionsForLevel(level);
  const previous = history.find((result) =>
    result.guidedLevelId === level.id &&
    !!result.questions &&
    levelAcceptsQuestions(level, result.questions),
  );
  return previous?.questions ?? [];
}

export function guidedLevelForAttempt(test: CurrentTest): QuickPlayLevel | undefined {
  const level = getQuickPlayLevel(test.guidedLevelId);
  if (test.guidedLevelSnapshot && (!level || test.guidedLevelSnapshot.contentVersion !== level.contentVersion ||
      !isGuidedLevelSnapshot(test.guidedLevelSnapshot, test.guidedLevelId, test.questions))) return undefined;
  return level && test.category === level.category && levelAcceptsQuestions(level, test.questions) ? level : undefined;
}

export function snapshotForLevel(level: QuickPlayLevel): GuidedLevelSnapshot | undefined {
  return level.contentVersion && level.objective && level.questionIds ? {
    id: level.id, contentVersion: level.contentVersion, title: level.title,
    objective: level.objective, questionIds: [...level.questionIds],
  } : undefined;
}

export function isGuidedLevelSnapshot(value: unknown, levelId: string | undefined, questions: Question[]): value is GuidedLevelSnapshot {
  if (!value || typeof value !== 'object') return false;
  const snapshot = value as GuidedLevelSnapshot;
  return snapshot.id === levelId && typeof snapshot.contentVersion === 'string' && !!snapshot.contentVersion.trim() &&
    typeof snapshot.title === 'string' && !!snapshot.title.trim() &&
    typeof snapshot.objective === 'string' && !!snapshot.objective.trim() && Array.isArray(snapshot.questionIds) &&
    snapshot.questionIds.length === questions.length && snapshot.questionIds.every((id, i) => id === questions[i].id);
}

export const nextQuickPlayLevel = (completed: readonly string[]) => quickPlayLevels.find(level => !completed.includes(level.id));
