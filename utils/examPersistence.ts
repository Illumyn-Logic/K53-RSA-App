import type { ExamState } from '@/types/assessments';
import { examKey, normalizeExamAttempt, scoreExam } from '@/utils/examEngine';

export function normalizeExamState(value: unknown): ExamState {
  const state = value && typeof value === 'object' ? value as Partial<ExamState> : {};
  const mockAttempts: ExamState['mockAttempts'] = {};
  const mockHistory: ExamState['mockHistory'] = [];
  const submittedMockIds = Array.isArray(state.submittedMockIds)
    ? [...new Set(state.submittedMockIds.filter((id): id is string => typeof id === 'string' && !!id))] : [];
  if (Array.isArray(state.mockHistory)) for (const result of state.mockHistory.slice(0, 100)) {
    if (!result || typeof result !== 'object' || typeof result.finalizedAt !== 'string' || !Number.isFinite(Date.parse(result.finalizedAt))) continue;
    const attempt = normalizeExamAttempt(result.attempt);
    if (!attempt || Date.parse(result.finalizedAt) < attempt.startedAt || attempt.set.mode !== 'mock' || result.id !== attempt.id || mockHistory.some(r => r.id === result.id)) continue;
    // Validate the derived score against the saved immutable content, never the live catalogue.
    const scored = scoreExam(attempt, Date.parse(result.finalizedAt));
    if (JSON.stringify(scored.sections) !== JSON.stringify(result.sections) || scored.score !== result.score ||
        scored.correctAnswers !== result.correctAnswers || scored.outcome !== result.outcome || scored.reason !== result.reason) continue;
    mockHistory.push(scored);
    if (!submittedMockIds.includes(scored.id)) submittedMockIds.push(scored.id);
  }
  if (state.mockAttempts && typeof state.mockAttempts === 'object') for (const [key, value] of Object.entries(state.mockAttempts)) {
    const attempt = normalizeExamAttempt(value);
    if (attempt?.set.mode === 'mock' && key === examKey(attempt.set.id, attempt.set.version) && !submittedMockIds.includes(attempt.id)) mockAttempts[key] = attempt;
  }
  return { mockAttempts, mockHistory, submittedMockIds };
}
