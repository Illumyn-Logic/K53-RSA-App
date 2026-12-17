import type { VehicleType } from '@/types/models';

export type ContentEvidence = {
  editorialStatus: 'draft' | 'reviewed';
  answerReview: 'pending' | 'approved' | 'not-applicable';
  publicationEligibility: 'withheld' | 'eligible';
  reusePermission: 'pending' | 'confirmed';
  sourceReferences: readonly string[];
  reviewedOn?: string;
  reviewerReference?: string;
};

export type LearningInsight = {
  id: string;
  contentVersion: string;
  type: 'discovery' | 'misconception' | 'safety' | 'vehicle' | 'rule-explanation' | 'refresher' | 'regulatory-update';
  title: string;
  body: string;
  placement: 'after-level';
  vehicleApplicability: 'shared-foundation' | readonly VehicleType[];
  evidence: ContentEvidence;
  jurisdiction?: string;
  publishedOn?: string;
  effectiveOn?: string;
  supersedes?: readonly string[];
};

export type GuidedLevelSnapshot = {
  id: string;
  contentVersion: string;
  title: string;
  objective: string;
  questionIds: string[];
};
