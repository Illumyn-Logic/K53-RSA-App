import type { QuickPlayPerformance, TestResult } from '@/types/models';
import { isQuestion, isVehicleType } from '@/utils/testEngine';
import { getQuickPlayLevel, isGuidedLevelSnapshot, levelAcceptsQuestions, snapshotForLevel } from '@/utils/quickPlayPath';

export const performanceKey = (id: string, version = '1'): string => JSON.stringify([id, version]);
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

function completedResult(value: unknown): TestResult | undefined {
  if (!record(value) || typeof value.id !== 'string' || !value.id || typeof value.date !== 'string' ||
      !Number.isFinite(Date.parse(value.date)) || typeof value.guidedLevelId !== 'string' ||
      typeof value.category !== 'string' || !isVehicleType(value.vehicleType) ||
      !Array.isArray(value.questions) || !value.questions.length || value.questions.length > 100 ||
      !value.questions.every(isQuestion) || new Set(value.questions.map(q => q.id)).size !== value.questions.length ||
      !Array.isArray(value.answers) || value.answers.length !== value.questions.length) return undefined;
  const questions = value.questions;
  const answers = value.answers;
  if (!answers.every((answer, i) => Number.isInteger(answer) && answer >= 0 && answer < questions[i].options.length)) return undefined;
  const correct = questions.filter((q, i) => q.correctAnswer === answers[i]).length;
  if (value.totalQuestions !== questions.length || value.correctAnswers !== correct || value.score !== Math.round(correct / questions.length * 100)) return undefined;
  const level = getQuickPlayLevel(value.guidedLevelId);
  const snapshot = isGuidedLevelSnapshot(value.guidedLevelSnapshot, value.guidedLevelId, questions)
    ? value.guidedLevelSnapshot : level && levelAcceptsQuestions(level, questions) ? snapshotForLevel(level) : undefined;
  if (snapshot && level?.contentVersion === snapshot.contentVersion &&
      (value.category !== level.category || !levelAcceptsQuestions(level, questions))) return undefined;
  return snapshot ? { ...value, guidedLevelSnapshot: snapshot } as TestResult : undefined;
}

export function recordGuidedPerformance(
  existing: Record<string, QuickPlayPerformance>, value: TestResult,
  historyBasis: QuickPlayPerformance['historyBasis'] = 'recorded-since-tracking',
): Record<string, QuickPlayPerformance> {
  const result = completedResult(value);
  if (!result?.guidedLevelSnapshot) return existing;
  const key = performanceKey(result.guidedLevelSnapshot.id, result.guidedLevelSnapshot.contentVersion);
  const previous = existing[key];
  if (previous?.attemptIds.includes(result.id)) return existing;
  const questions = { ...previous?.questions };
  result.questions!.forEach((question, i) => {
    const answer = result.answers![i]!;
    const correct = answer === question.correctAnswer;
    questions[question.id] = {
      question, latestAttemptId: result.id, latestAnswer: answer, latestCorrect: correct,
      firstMistake: previous?.questions[question.id]?.firstMistake ?? (!correct ? {
        attemptId: result.id, date: result.date, selectedAnswer: answer, question,
      } : undefined),
    };
  });
  return { ...existing, [key]: {
    levelId: result.guidedLevelSnapshot.id, contentVersion: result.guidedLevelSnapshot.contentVersion,
    attemptIds: [...(previous?.attemptIds ?? []), result.id], firstResult: previous?.firstResult ?? result,
    latestResult: result, bestResult: !previous || result.score > previous.bestResult.score ? result : previous.bestResult,
    historyBasis: previous?.historyBasis ?? historyBasis, questions,
  } };
}

export function normalizeQuickPlayPerformance(value: unknown, retainedHistory: readonly TestResult[]): Record<string, QuickPlayPerformance> {
  let normalized: Record<string, QuickPlayPerformance> = {};
  if (record(value)) for (const [key, entry] of Object.entries(value)) {
    if (!record(entry)) continue;
    const first = completedResult(entry.firstResult);
    const latest = completedResult(entry.latestResult);
    const best = completedResult(entry.bestResult);
    const snapshot = first?.guidedLevelSnapshot;
    if (!first || !latest || !best || !snapshot || key !== performanceKey(snapshot.id, snapshot.contentVersion) ||
        [latest, best].some(result => result.guidedLevelSnapshot?.id !== snapshot.id || result.guidedLevelSnapshot?.contentVersion !== snapshot.contentVersion) ||
        best.score < Math.max(first.score, latest.score) || !Array.isArray(entry.attemptIds) ||
        !entry.attemptIds.every(id => typeof id === 'string' && !!id) ||
        ![first.id, latest.id, best.id].every(id => (entry.attemptIds as string[]).includes(id))) continue;
    normalized = recordGuidedPerformance(normalized, latest);
    const questions = normalized[key].questions;
    if (record(entry.questions)) for (const [id, question] of Object.entries(questions)) {
      const saved = entry.questions[id];
      const mistake = record(saved) ? saved.firstMistake : undefined;
      if (record(mistake) && isQuestion(mistake.question) && mistake.question.id === id &&
          typeof mistake.attemptId === 'string' && entry.attemptIds.includes(mistake.attemptId) &&
          typeof mistake.date === 'string' && Number.isFinite(Date.parse(mistake.date)) &&
          Number.isInteger(mistake.selectedAnswer) && (mistake.selectedAnswer as number) >= 0 &&
          (mistake.selectedAnswer as number) < mistake.question.options.length && mistake.selectedAnswer !== mistake.question.correctAnswer) {
        questions[id] = { ...question, firstMistake: mistake as NonNullable<typeof question.firstMistake> };
      }
    }
    normalized[key] = {
      ...normalized[key], firstResult: first, latestResult: latest, bestResult: best,
      attemptIds: [...new Set(entry.attemptIds as string[])],
      historyBasis: entry.historyBasis === 'recorded-since-tracking' ? 'recorded-since-tracking' : 'retained-history-and-new',
    };
  }
  for (const result of [...retainedHistory].reverse()) normalized = recordGuidedPerformance(normalized, result, 'retained-history-and-new');
  return normalized;
}
