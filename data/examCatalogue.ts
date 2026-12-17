import type { ExamAttempt, ExamQuestion, ExamSet, LearnerCode } from '@/types/assessments';
import { questionBank } from '@/utils/testEngine';
import { questionKey } from '@/utils/examEngine';
import { hmvDemoPreview, hmvTest1Preview } from '@/data/hmvTest1Preview';

const pending = { status: 'pending' as const, evidence: [] };
const demoIds = ['q001', 'q004', 'q006', 'q007'];
const demoQuestions: ExamQuestion[] = demoIds.map((id, i) => {
  const question = questionBank.find(q => q.id === id)!;
  const ref = { datasetId: 'legacy-practice', datasetVersion: '1', questionId: id };
  return { ...question, id: questionKey(ref), ref, number: i + 1,
    category: question.category as ExamQuestion['category'], optionIds: question.options.map((_, i) => `legacy-option-${i}`),
    learnerCodes: [1, 2, 3], sourceReference: 'Existing published Quick Play foundation; interface demonstration only',
    media: [], relatedSignIds: [], review: 'legacy-published',
  };
});

export const examDemonstration: ExamSet = {
  id: 'exam-interface-demo', version: '1', title: 'Examination demonstration', mode: 'demo',
  publication: 'legacy-published', review: pending, learnerCodes: [1, 2, 3],
  configuration: { id: 'interface-demo', version: '1', durationSeconds: null, review: pending,
    sections: ['road_rules', 'road_signs', 'vehicle_controls'].map(category => ({
      category: category as ExamQuestion['category'], questionCount: demoQuestions.filter(q => q.category === category).length,
      minCorrect: 0, required: false,
    })).filter(section => section.questionCount > 0),
  }, questions: demoQuestions,
};

export type ExamCatalogueEntry = {
  id: string; version: string; title: string; learnerCodes: readonly (1 | 2 | 3)[];
  questionCount?: number; durationSeconds?: number; paperNumber: number; status: 'source-pending' | 'review-pending' | 'development-preview' | 'available';
  description: string; set?: ExamSet; demonstration?: Pick<ExamSet, 'id' | 'version'>;
};

// Six owner-described papers per code are planned entries, not fabricated datasets.
// The registry accepts further independent entries; six is not an engine limit.
export const examCatalogue: readonly ExamCatalogueEntry[] = ([1, 2, 3] as const).flatMap(code =>
  Array.from({ length: 6 }, (_, i): ExamCatalogueEntry => {
    const paperNumber = i + 1;
    if (code === 3 && paperNumber === 1) return {
      id: hmvTest1Preview.id, version: hmvTest1Preview.version, title: hmvTest1Preview.title,
      learnerCodes: [3], paperNumber, questionCount: 64, durationSeconds: 3600,
      status: __DEV__ ? 'development-preview' : 'review-pending',
      description: 'Provisional source answers and section targets. Content and reuse review required before deployment.',
      set: __DEV__ ? hmvTest1Preview : undefined,
      demonstration: { id: hmvDemoPreview.id, version: hmvDemoPreview.version },
    };
    return { id: `${code === 1 ? 'motorcycle' : code === 2 ? 'light' : 'heavy'}-test-${String(paperNumber).padStart(2, '0')}`,
      version: '1', title: `Test ${paperNumber}`, learnerCodes: [code], paperNumber, status: 'source-pending',
      description: 'This paper has not yet been added to this build.',
    };
  }),
);

export function getExamSet(id: string, version: string): ExamSet | undefined {
  if (id === examDemonstration.id && version === examDemonstration.version) return examDemonstration;
  if (__DEV__ && id === hmvDemoPreview.id && version === hmvDemoPreview.version) return hmvDemoPreview;
  return examCatalogue.find(set => set.id === id && set.version === version)?.set;
}

export type ExamPreparation = { paper: ExamCatalogueEntry; demonstration: ExamSet; learnerCode: LearnerCode };

// A supplied paper can name its own demo. Otherwise use the existing interface
// demonstration; never manufacture questions or enable a source-pending paper.
export function getExamPreparation(id: unknown, version: unknown, code: unknown): ExamPreparation | undefined {
  const learnerCode = code === 1 || code === '1' ? 1 : code === 2 || code === '2' ? 2 : code === 3 || code === '3' ? 3 : null;
  if (!learnerCode || typeof id !== 'string' || typeof version !== 'string') return undefined;
  const paper = examCatalogue.find(entry => entry.id === id && entry.version === version && entry.learnerCodes.includes(learnerCode));
  if (!paper?.set || paper.set.mode !== 'mock' || !paper.set.learnerCodes.includes(learnerCode)) return undefined;
  const reference = paper.demonstration ?? examDemonstration;
  const demonstration = getExamSet(reference.id, reference.version);
  if (!demonstration || demonstration.mode !== 'demo' || !demonstration.learnerCodes.includes(learnerCode)) return undefined;
  return { paper, demonstration, learnerCode };
}

export function getPreparationForDemo(attempt: ExamAttempt | undefined, paperId: unknown, paperVersion: unknown): ExamPreparation | undefined {
  if (!attempt || attempt.set.mode !== 'demo') return undefined;
  const preparation = getExamPreparation(paperId, paperVersion, attempt.learnerCode);
  return preparation?.demonstration.id === attempt.set.id && preparation.demonstration.version === attempt.set.version ? preparation : undefined;
}
