import type { ExamQuestion, ExamSet, ReviewCheck } from '@/types/assessments';
import { questionKey } from '@/utils/examEngine';

const approved: ReviewCheck = { status: 'approved', evidence: [{ reference: 'Synthetic test-only evidence', reviewedOn: '2026-11-01', reviewer: 'Fixture reviewer' }] };
export function syntheticSet(id = 'synthetic-a', code: 2 | 3 = 2): ExamSet {
  const categories = ['road_rules', 'road_signs', 'vehicle_controls'] as const;
  const questions: ExamQuestion[] = categories.flatMap((category, index) => [0, 1].map(n => {
    const ref = { datasetId: `${id}-data`, datasetVersion: '1', questionId: `q${index * 2 + n}` };
    return { id: questionKey(ref), ref, number: index * 2 + n + 1, category,
      question: `Synthetic ${id} token ${index}-${n}: select the first token.`, options: ['Token Alpha', 'Token Beta', 'Token Gamma'],
      optionIds: ['A', 'B', 'C'], correctAnswer: 0, explanation: 'Synthetic fixture specifies the first token; no road facts.',
      learnerCodes: [code], sourceReference: 'Test-only synthetic fixture; never included in the app catalogue',
      media: [], relatedSignIds: [], review: { answer: approved, category: approved, applicability: approved, media: approved, rights: approved },
    };
  }));
  return { id, version: '1', title: `Test-only ${id}`, mode: 'mock', publication: 'approved', review: approved,
    learnerCodes: [code], configuration: { id: `${id}-config`, version: '1', durationSeconds: code === 2 ? 120 : 180,
      review: approved, sections: categories.map(category => ({ category, questionCount: 2, minCorrect: 1, required: true })) }, questions,
  };
}
