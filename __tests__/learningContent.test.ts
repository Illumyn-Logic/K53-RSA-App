import type { ContentEvidence, LearningInsight } from '@/types/learningContent';
import { questionBank } from '@/utils/testEngine';
import { hasPublicationEvidence, insightsForLevel, isInsightEligible, isQuickPlayQuestionEligible } from '@/utils/learningContent';

const evidence: ContentEvidence = {
  editorialStatus: 'reviewed', answerReview: 'not-applicable', publicationEligibility: 'eligible',
  reusePermission: 'confirmed', sourceReferences: ['Synthetic test source'], reviewedOn: '2026-12-15', reviewerReference: 'test-review',
};
const insight: LearningInsight = {
  id: 'synthetic', contentVersion: '1', type: 'refresher', title: 'Fixture', body: 'Synthetic content, never published.',
  placement: 'after-level', vehicleApplicability: 'shared-foundation', evidence,
};

test('the inherited publication baseline pins exact question content without approving new or edited items', () => {
  const question = questionBank[0];
  expect(isQuickPlayQuestionEligible(question)).toBe(true);
  expect(isQuickPlayQuestionEligible({ ...question, id: 'new-unreviewed' })).toBe(false);
  expect(isQuickPlayQuestionEligible({ ...question, correctAnswer: 1 })).toBe(false);
  expect(isQuickPlayQuestionEligible({ ...question, explanation: 'Unreviewed revision' })).toBe(false);
});

test('every publication gate fails closed and assessed questions need approved answers', () => {
  expect(hasPublicationEvidence(evidence)).toBe(true);
  expect(hasPublicationEvidence(evidence, true)).toBe(false);
  expect(hasPublicationEvidence({ ...evidence, answerReview: 'approved' }, true)).toBe(true);
  const rejected: Partial<ContentEvidence>[] = [
    { editorialStatus: 'draft' }, { publicationEligibility: 'withheld' }, { reusePermission: 'pending' },
    { answerReview: 'pending' }, { sourceReferences: [] }, { sourceReferences: [' '] },
    { reviewedOn: undefined }, { reviewedOn: '2026-02-30' }, { reviewedOn: '2026-99-99' }, { reviewerReference: ' ' },
  ];
  rejected.forEach(change => expect(hasPublicationEvidence({ ...evidence, ...change })).toBe(false));
});

test('insight selection respects vehicle, review dates and empty production catalogue', () => {
  expect(isInsightEligible(insight, 'code10', '2026-12-16')).toBe(true);
  expect(isInsightEligible({ ...insight, vehicleApplicability: ['code1'] }, 'code10', '2026-12-16')).toBe(false);
  expect(isInsightEligible({ ...insight, vehicleApplicability: ['code1'] }, 'code1', '2026-12-16')).toBe(true);
  expect(isInsightEligible(insight, 'code8', '2026-12-14')).toBe(false);
  expect(isInsightEligible(insight, 'code8', 'invalid')).toBe(false);
  expect(insightsForLevel(['synthetic'], 'code8', '2026-12-16')).toEqual([]);
});

test('regulatory updates need South African jurisdiction, publication and effective dates', () => {
  const update: LearningInsight = { ...insight, type: 'regulatory-update', jurisdiction: 'ZA', publishedOn: '2026-12-10', effectiveOn: '2026-12-16' };
  expect(isInsightEligible(update, 'code8', '2026-12-16')).toBe(true);
  expect(isInsightEligible({ ...update, jurisdiction: 'unknown' }, 'code8', '2026-12-16')).toBe(false);
  expect(isInsightEligible({ ...update, effectiveOn: '2027-01-01' }, 'code8', '2026-12-16')).toBe(false);
  expect(isInsightEligible({ ...update, publishedOn: undefined }, 'code8', '2026-12-16')).toBe(false);
});
