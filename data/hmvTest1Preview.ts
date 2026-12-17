import source from '@/data/Demo-Mock/hmv-test-01.json';
import { hmvMedia } from '@/data/hmvTest1Media';
import { questionKey } from '@/utils/examEngine';
import type { ExamCategory, ExamQuestion, ExamQuestionReview, ExamSet } from '@/types/assessments';

const pending = () => ({ status: 'pending' as const, evidence: [] });
const categoryMap: Record<string, ExamCategory> = { rules: 'road_rules', signs: 'road_signs', controls: 'vehicle_controls' };
const review = (): ExamQuestionReview => ({ answer: pending(), category: pending(), applicability: pending(), media: pending(), rights: pending() });

function questions(mode: 'demo' | 'mock'): ExamQuestion[] {
  return source.questions.filter(q => q.mode === mode).map(q => {
    const ref = { datasetId: 'owner-hmv-test-01', datasetVersion: source.schemaVersion, questionId: q.id };
    return { id: questionKey(ref), ref, number: q.number, category: categoryMap[q.category], question: q.question,
      options: q.options.map(option => option.text), optionIds: q.options.map(option => option.id),
      correctAnswer: q.options.findIndex(option => option.id === q.suggestedAnswerId), explanation: '', learnerCodes: [3],
      sourceReference: 'Owner-supplied TOP TEACH HMV Test 1; data/Demo-Mock/hmv-test-01.json', sourcePage: q.sourcePage,
      relatedSignIds: q.signAssetCandidates.map(candidate => candidate.id), review: review(),
      sourceReview: { reviewRequired: q.reviewRequired, answerStatus: q.answerStatus, suggestedAnswerId: q.suggestedAnswerId, originalCategory: q.category },
      media: q.illustrations.map((path, i) => {
        const asset = hmvMedia[path as keyof typeof hmvMedia];
        // An unregistered future input fails the start-time media validation,
        // rather than throwing while the whole application imports its catalogue.
        return { id: asset?.id ?? `hmv-test-01/${path}`, version: asset?.version ?? '1', sha256: asset?.sha256 ?? '',
          alt: `Source Test 1 question ${q.number}, illustration ${i + 1}. Alternative description awaits review.` };
      }),
    };
  });
}

export const hmvTest1Preview: ExamSet = {
  id: 'hmv-test-01', version: '1', title: 'HMV Test 1', mode: 'mock', publication: 'development-preview', review: pending(), learnerCodes: [3],
  configuration: { id: 'hmv-test-01-source-config', version: '1', durationSeconds: source.exam.durationSeconds, review: pending(),
    sections: Object.entries(source.exam.categoryCounts).map(([category, count]) => ({
      category: categoryMap[category], questionCount: count,
      minCorrect: source.exam.passThresholds[category as keyof typeof source.exam.passThresholds], required: true,
    })),
  }, questions: questions('mock'),
};

export const hmvDemoPreview: ExamSet = {
  id: 'hmv-test-01-demo', version: '1', title: 'Test 1 demonstration', mode: 'demo', publication: 'development-preview', review: pending(), learnerCodes: [3],
  configuration: { id: 'hmv-test-01-demo-config', version: '1', durationSeconds: null, review: pending(),
    sections: ['rules', 'signs', 'controls'].map(category => ({ category: categoryMap[category],
      questionCount: source.questions.filter(q => q.mode === 'demo' && q.category === category).length, minCorrect: 0, required: false,
    })).filter(section => section.questionCount > 0),
  }, questions: questions('demo'),
};
