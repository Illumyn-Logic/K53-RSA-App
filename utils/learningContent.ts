import { learningInsights, legacyQuickPlayQuestionSignatures, quickPlayQuestionReviews } from '@/data/quickPlayContent';
import type { ContentEvidence, LearningInsight } from '@/types/learningContent';
import type { Question, VehicleType } from '@/types/models';

const dateIsValid = (value: string | undefined): boolean =>
  !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(`${value}T00:00:00Z`)) &&
  new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

export function hasPublicationEvidence(evidence: ContentEvidence, needsAnswer = false): boolean {
  return evidence.editorialStatus === 'reviewed' && evidence.publicationEligibility === 'eligible' &&
    evidence.reusePermission === 'confirmed' &&
    (needsAnswer ? evidence.answerReview === 'approved' : evidence.answerReview !== 'pending') &&
    evidence.sourceReferences.some(reference => reference.trim().length > 0) &&
    dateIsValid(evidence.reviewedOn) && !!evidence.reviewerReference?.trim();
}

export function isQuickPlayQuestionEligible(question: Question): boolean {
  const signature = JSON.stringify([question.id, question.category, question.question, question.options,
    question.correctAnswer, question.explanation, question.signId ?? null]);
  const review = quickPlayQuestionReviews[question.id];
  return legacyQuickPlayQuestionSignatures[question.id] === signature ||
    (!!review && review.signature === signature && hasPublicationEvidence(review.evidence, true));
}

export function isInsightEligible(insight: LearningInsight, vehicle: VehicleType, today: string): boolean {
  return !!insight.id.trim() && !!insight.contentVersion.trim() && !!insight.title.trim() && !!insight.body.trim() &&
    insight.placement === 'after-level' && hasPublicationEvidence(insight.evidence) &&
    dateIsValid(today) && insight.evidence.reviewedOn! <= today &&
    (insight.vehicleApplicability === 'shared-foundation' || insight.vehicleApplicability.includes(vehicle)) &&
    (insight.type !== 'regulatory-update' || (
      insight.jurisdiction === 'ZA' && dateIsValid(insight.publishedOn) && dateIsValid(insight.effectiveOn) &&
      insight.publishedOn! <= today && insight.effectiveOn! <= today
    ));
}

// An empty catalogue intentionally renders no placeholder or fabricated update.
// After-level placement prevents an insight from leaking answers in the current set.
export function insightsForLevel(ids: readonly string[], vehicle: VehicleType, today: string): LearningInsight[] {
  const eligible = learningInsights.filter(insight => isInsightEligible(insight, vehicle, today));
  const superseded = new Set(eligible.flatMap(insight => insight.supersedes ?? []));
  return eligible.filter(insight => ids.includes(insight.id) && !superseded.has(insight.id));
}
