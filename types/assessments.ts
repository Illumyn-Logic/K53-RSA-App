import type { Question, VehicleType } from '@/types/models';

export type LearnerCode = 1 | 2 | 3;
export type ExamCategory = 'road_rules' | 'road_signs' | 'vehicle_controls';
export type ReviewEvidence = { reference: string; reviewedOn: string; reviewer: string };
export type ReviewCheck = { status: 'pending' | 'approved'; evidence: ReviewEvidence[] };
export type ExamQuestionReview = Record<'answer' | 'category' | 'applicability' | 'media' | 'rights', ReviewCheck>;
export type ExamMedia = { id: string; version: string; sha256: string; alt: string };
export type ExamQuestion = Question & {
  ref: { datasetId: string; datasetVersion: string; questionId: string };
  number: number;
  optionIds: string[];
  category: ExamCategory;
  learnerCodes: LearnerCode[];
  sourceReference: string;
  sourcePage?: number;
  media: ExamMedia[];
  relatedSignIds: string[];
  review: 'legacy-published' | ExamQuestionReview;
  sourceReview?: { reviewRequired: boolean; answerStatus: string; suggestedAnswerId: string; originalCategory: string };
};
export type ExamConfiguration = {
  id: string;
  version: string;
  durationSeconds: number | null;
  sections: { category: ExamCategory; questionCount: number; minCorrect: number; required: boolean }[];
  review: ReviewCheck;
};
export type ExamSet = {
  id: string;
  version: string;
  title: string;
  mode: 'demo' | 'mock';
  publication: 'approved' | 'development-preview' | 'legacy-published';
  review: ReviewCheck;
  learnerCodes: LearnerCode[];
  configuration: ExamConfiguration;
  questions: ExamQuestion[];
};
export type ExamAttempt = {
  id: string;
  set: ExamSet;
  vehicleType: VehicleType;
  learnerCode: LearnerCode;
  answers: (number | null)[];
  currentIndex: number;
  startedAt: number;
  expiresAt: number | null;
};
export type ExamResult = {
  id: string;
  attempt: ExamAttempt;
  finalizedAt: string;
  reason: 'submitted' | 'expired';
  sections: { category: ExamCategory; total: number; answered: number; correct: number; minCorrect: number; metTarget: boolean; required: boolean }[];
  correctAnswers: number;
  score: number;
  outcome: 'demo' | 'provisional' | 'passed' | 'failed';
};
export type ExamState = {
  mockAttempts: Record<string, ExamAttempt>;
  mockHistory: ExamResult[];
  submittedMockIds: string[];
};
