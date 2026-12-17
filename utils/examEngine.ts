import type { ExamAttempt, ExamCategory, ExamMedia, ExamQuestion, ExamResult, ExamSet, LearnerCode, ReviewCheck } from '@/types/assessments';
import type { VehicleType } from '@/types/models';
import { canRecordAnswer, answerSummary } from '@/utils/assessmentCore';
import { isQuickPlayQuestionEligible } from '@/utils/learningContent';

export const examKey = (id: string, version: string): string => JSON.stringify([id, version]);
export const questionKey = (q: ExamQuestion['ref']): string => JSON.stringify([q.datasetId, q.datasetVersion, q.questionId]);
const categories: ExamCategory[] = ['road_rules', 'road_signs', 'vehicle_controls'];
const nonblank = (value: unknown): value is string => typeof value === 'string' && !!value.trim();
const codes = (value: unknown): value is LearnerCode[] => Array.isArray(value) && value.length > 0 && new Set(value).size === value.length && value.every(c => c === 1 || c === 2 || c === 3);
const date = (value: unknown): boolean => nonblank(value) && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

export function approvedReview(value: unknown): value is ReviewCheck {
  return record(value) && value.status === 'approved' && Array.isArray(value.evidence) && value.evidence.length > 0 &&
    value.evidence.every(e => record(e) && nonblank(e.reference) && date(e.reviewedOn) && nonblank(e.reviewer));
}

export function validMedia(value: unknown): value is ExamMedia {
  return record(value) && nonblank(value.id) && nonblank(value.version) && nonblank(value.alt) &&
    typeof value.sha256 === 'string' && /^[a-f0-9]{64}$/.test(value.sha256);
}

function validQuestion(value: unknown, preview: boolean, demo: boolean): value is ExamQuestion {
  if (!record(value) || !record(value.ref) || ![value.ref.datasetId, value.ref.datasetVersion, value.ref.questionId].every(nonblank) ||
      value.id !== questionKey(value.ref as ExamQuestion['ref']) || !categories.includes(value.category as ExamCategory) ||
      !Number.isSafeInteger(value.number) || (value.number as number) < 1 || !nonblank(value.question) ||
      !Array.isArray(value.options) || value.options.length < 2 || value.options.length > 8 || !value.options.every(nonblank) ||
      !Array.isArray(value.optionIds) || value.optionIds.length !== value.options.length || !value.optionIds.every(nonblank) ||
      new Set(value.optionIds).size !== value.optionIds.length || !Number.isInteger(value.correctAnswer) ||
      (value.correctAnswer as number) < 0 || (value.correctAnswer as number) >= value.options.length ||
      typeof value.explanation !== 'string' || !codes(value.learnerCodes) || !nonblank(value.sourceReference) ||
      (value.sourcePage !== undefined && (!Number.isSafeInteger(value.sourcePage) || (value.sourcePage as number) < 1)) ||
      !Array.isArray(value.media) || !value.media.every(validMedia) || !Array.isArray(value.relatedSignIds) || !value.relatedSignIds.every(nonblank)) return false;
  if (preview) return record(value.review) && ['answer', 'category', 'applicability', 'media', 'rights'].every(key => record((value.review as Record<string, unknown>)[key]));
  if (demo && value.review === 'legacy-published') {
    return value.ref.datasetId === 'legacy-practice' && isQuickPlayQuestionEligible({ ...value, id: value.ref.questionId } as ExamQuestion);
  }
  return nonblank(value.explanation) && record(value.review) &&
    ['answer', 'category', 'applicability', 'media', 'rights'].every(key => approvedReview((value.review as Record<string, unknown>)[key]));
}

// Shape validation is also used for retained immutable snapshots. Starting a new
// attempt additionally requires publication evidence and registered static images.
export function validExamSet(value: unknown, allowPreview = false): value is ExamSet {
  if (!record(value) || !nonblank(value.id) || !nonblank(value.version) || !nonblank(value.title) ||
      !['demo', 'mock'].includes(value.mode as string) || !codes(value.learnerCodes) || !record(value.configuration)) return false;
  const preview = value.publication === 'development-preview';
  const legacy = value.publication === 'legacy-published' && value.mode === 'demo';
  if (preview ? !allowPreview : !legacy && (value.publication !== 'approved' || !approvedReview(value.review))) return false;
  const config = value.configuration;
  if (!nonblank(config.id) || !nonblank(config.version) ||
      (value.mode === 'mock' ? !Number.isSafeInteger(config.durationSeconds) || (config.durationSeconds as number) <= 0 || !Number.isSafeInteger((config.durationSeconds as number) * 1000) : config.durationSeconds !== null) ||
      (!preview && !legacy && !approvedReview(config.review)) || !Array.isArray(config.sections) || !config.sections.length ||
      !config.sections.every(s => record(s) && categories.includes(s.category as ExamCategory) && Number.isSafeInteger(s.questionCount) &&
        (s.questionCount as number) > 0 && Number.isSafeInteger(s.minCorrect) && (s.minCorrect as number) >= 0 &&
        (s.minCorrect as number) <= (s.questionCount as number) && typeof s.required === 'boolean') ||
      new Set(config.sections.map(s => s.category)).size !== config.sections.length ||
      (value.mode === 'mock' && !config.sections.some(s => s.required)) ||
      !Array.isArray(value.questions) || !value.questions.length || !value.questions.every(q => validQuestion(q, preview, value.mode === 'demo'))) return false;
  const questions = value.questions as ExamQuestion[];
  return new Set(questions.map(q => q.id)).size === questions.length &&
    questions.every(q => (value.learnerCodes as LearnerCode[]).every(code => q.learnerCodes.includes(code))) &&
    config.sections.every(s => questions.filter(q => q.category === s.category).length === s.questionCount) &&
    config.sections.reduce((sum, s) => sum + s.questionCount, 0) === questions.length;
}

export function createExamAttempt(set: ExamSet, vehicleType: VehicleType, learnerCode: LearnerCode,
  resolveMedia: (media: ExamMedia) => boolean, allowPreview = false, now = Date.now()): ExamAttempt {
  if (!validExamSet(set, allowPreview) || !Number.isSafeInteger(now) || now < 0 ||
      (set.configuration.durationSeconds !== null && !Number.isSafeInteger(now + set.configuration.durationSeconds * 1000)) ||
      !set.learnerCodes.includes(learnerCode) || !set.questions.every(q => q.media.every(resolveMedia))) {
    throw new Error('This examination is not available: content, configuration or illustrations need review.');
  }
  return {
    id: now.toString(36) + '-' + Math.random().toString(36).slice(2, 12),
    set: JSON.parse(JSON.stringify(set)), vehicleType, learnerCode,
    answers: set.questions.map(() => null), currentIndex: 0, startedAt: now,
    expiresAt: set.configuration.durationSeconds === null ? null : now + set.configuration.durationSeconds * 1000,
  };
}

export const canAnswerExam = (attempt: ExamAttempt, index: number, answer: number, now = Date.now()): boolean =>
  canRecordAnswer({ ...attempt, questions: attempt.set.questions }, index, answer, true, now);

export function examQuestionView(question: ExamQuestion) {
  // Correct answer, explanation and review evidence never enter the active UI model.
  return { id: question.id, question: question.question, options: question.options, signId: question.signId };
}

export function scoreExam(attempt: ExamAttempt, now = Date.now()): ExamResult {
  const sections = attempt.set.configuration.sections.map(section => {
    const indices = attempt.set.questions.map((q, i) => q.category === section.category ? i : -1).filter(i => i >= 0);
    const correct = indices.filter(i => attempt.answers[i] === attempt.set.questions[i].correctAnswer).length;
    return { category: section.category, total: indices.length, correct, answered: indices.filter(i => attempt.answers[i] !== null).length,
      minCorrect: section.minCorrect, required: section.required, metTarget: correct >= section.minCorrect };
  });
  const { correctAnswers } = answerSummary(attempt.set.questions, attempt.answers);
  return { id: attempt.id, attempt: JSON.parse(JSON.stringify(attempt)), finalizedAt: new Date(now).toISOString(),
    reason: attempt.expiresAt !== null && now >= attempt.expiresAt ? 'expired' : 'submitted', sections,
    correctAnswers, score: Math.round(correctAnswers / attempt.set.questions.length * 100),
    outcome: attempt.set.mode === 'demo' ? 'demo' : attempt.set.publication === 'development-preview' ? 'provisional'
      : sections.every(s => !s.required || s.metTarget) ? 'passed' : 'failed',
  };
}

export function normalizeExamAttempt(value: unknown): ExamAttempt | null {
  if (!record(value) || !nonblank(value.id) || !validExamSet(value.set, true) ||
      !['code1', 'code8', 'code10'].includes(value.vehicleType as string) || !value.set.learnerCodes.includes(value.learnerCode as LearnerCode) ||
      !Array.isArray(value.answers) || value.answers.length !== value.set.questions.length ||
      !value.answers.every((a, i) => a === null || (Number.isInteger(a) && a >= 0 && a < (value.set as ExamSet).questions[i].options.length)) ||
      !Number.isSafeInteger(value.startedAt) || (value.startedAt as number) < 0 || !Number.isInteger(value.currentIndex) || (value.currentIndex as number) < 0 ||
      (value.currentIndex as number) >= value.set.questions.length ||
      (value.set.configuration.durationSeconds === null ? value.expiresAt !== null :
        !Number.isSafeInteger(value.expiresAt) || value.expiresAt !== (value.startedAt as number) + value.set.configuration.durationSeconds * 1000)) return null;
  return value as unknown as ExamAttempt;
}
