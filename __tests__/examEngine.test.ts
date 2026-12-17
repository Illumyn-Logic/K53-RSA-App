import { canAnswerExam, createExamAttempt, examKey, examQuestionView, normalizeExamAttempt, questionKey, scoreExam, validExamSet } from '@/utils/examEngine';
import { normalizeExamState } from '@/utils/examPersistence';
import { syntheticSet } from './examFixtures';
import { hmvTest1Preview, hmvDemoPreview } from '@/data/hmvTest1Preview';
import { examCatalogue, examDemonstration, getExamPreparation, getPreparationForDemo } from '@/data/examCatalogue';
import source from '@/data/Demo-Mock/hmv-test-01.json';
import { resolveExamMedia } from '@/data/examMedia';
import { hmvMedia } from '@/data/hmvTest1Media';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

test('all 39 original image bytes match the pinned asset versions', () => {
  expect(Object.keys(hmvMedia)).toHaveLength(39);
  for (const [path, asset] of Object.entries(hmvMedia)) {
    expect(createHash('sha256').update(readFileSync(resolve('data/Demo-Mock', path))).digest('hex')).toBe(asset.sha256);
  }
});

test('source Test 1 retains fixed order, answers, metadata, 64 questions, sections and two-image order', () => {
  expect(validExamSet(hmvTest1Preview)).toBe(false);
  expect(validExamSet(hmvTest1Preview, true)).toBe(true);
  expect(validExamSet(hmvDemoPreview, true)).toBe(true);
  expect(hmvDemoPreview.questions).toHaveLength(4);
  expect(validExamSet(examDemonstration)).toBe(true);
  expect(hmvTest1Preview.questions).toHaveLength(64);
  expect(hmvTest1Preview.questions.map(q => q.ref.questionId)).toEqual(Array.from({ length: 64 }, (_, i) => `hmv-${String(i + 1).padStart(2, '0')}`));
  expect(hmvTest1Preview.configuration.sections.map(s => [s.questionCount, s.minCorrect])).toEqual([[28, 22], [28, 23], [8, 6]]);
  expect(hmvTest1Preview.questions.every(q => q.sourceReview?.reviewRequired === true)).toBe(true);
  const two = hmvTest1Preview.questions[12].media;
  expect(two.map(m => m.id)).toEqual(['hmv-test-01/mock-images/hmv-13-2.png', 'hmv-test-01/mock-images/hmv-13-1.png']);
  expect(two.every(m => resolveExamMedia(m) !== undefined)).toBe(true);
  expect(examCatalogue.filter(entry => entry.set)).toHaveLength(1);
  expect(examCatalogue.filter(entry => entry.learnerCodes.includes(2)).every(entry => !entry.set)).toBe(true);
});

test('the adapter preserves every source prompt, option, suggested answer and original illustration order as supplied', () => {
  for (const set of [hmvDemoPreview, hmvTest1Preview]) {
    const originals = source.questions.filter(q => q.mode === set.mode);
    expect(set.questions).toHaveLength(originals.length);
    originals.forEach((q, index) => {
      expect(set.questions[index]).toMatchObject({ question: q.question, number: q.number, sourcePage: q.sourcePage,
        options: q.options.map(option => option.text), optionIds: q.options.map(option => option.id),
        correctAnswer: q.options.findIndex(option => option.id === q.suggestedAnswerId),
        sourceReview: { reviewRequired: q.reviewRequired, answerStatus: q.answerStatus, suggestedAnswerId: q.suggestedAnswerId, originalCategory: q.category } });
      expect(set.questions[index].media.map(m => m.id)).toEqual(q.illustrations.map(path => `hmv-test-01/${path}`));
    });
  }
});

test('paper preparation validates code/version and accepts return context only from its associated demonstration', () => {
  expect(getExamPreparation('hmv-test-01', '1', '3')).toMatchObject({ paper: { id: 'hmv-test-01' }, demonstration: { id: 'hmv-test-01-demo' }, learnerCode: 3 });
  for (const [id, version, code] of [['hmv-test-01', '1', '2'], ['hmv-test-01', '2', '3'], ['hmv-test-01', '1', ['3']], ['heavy-test-02', '1', '3']]) {
    expect(getExamPreparation(id, version, code)).toBeUndefined();
  }
  const demo = createExamAttempt(hmvDemoPreview, 'code10', 3, () => true, true);
  expect(getPreparationForDemo(demo, 'hmv-test-01', '1')?.paper.id).toBe('hmv-test-01');
  expect(getPreparationForDemo(demo, 'hmv-test-01', '2')).toBeUndefined();
  expect(getPreparationForDemo(undefined, 'hmv-test-01', '1')).toBeUndefined();
  const otherDemo = createExamAttempt(examDemonstration, 'code10', 3, () => true);
  expect(getPreparationForDemo(otherDemo, 'hmv-test-01', '1')).toBeUndefined();
  const paper = createExamAttempt(hmvTest1Preview, 'code10', 3, () => true, true);
  expect(getPreparationForDemo(paper, 'hmv-test-01', '1')).toBeUndefined();
});

test('answer edits, exact deadline, snapshot independence and hidden active answer keys', () => {
  const set = syntheticSet();
  const attempt = createExamAttempt(set, 'code8', 2, () => true, false, 1000);
  expect(attempt.expiresAt).toBe(121000);
  set.questions[0].correctAnswer = 2;
  expect(attempt.set.questions[0].correctAnswer).toBe(0);
  expect(canAnswerExam(attempt, 0, 1, 2000)).toBe(true);
  attempt.answers[0] = 1;
  expect(canAnswerExam(attempt, 0, 0, 2000)).toBe(true);
  expect(canAnswerExam(attempt, 0, 0, 121000)).toBe(false);
  expect(canAnswerExam(attempt, -1, 0, 2000)).toBe(false);
  const view = examQuestionView(attempt.set.questions[0]);
  expect(Object.keys(view).sort()).toEqual(['id', 'options', 'question', 'signId']);
  expect(view).not.toHaveProperty('correctAnswer');
  expect(view).not.toHaveProperty('explanation');
  expect(normalizeExamAttempt(JSON.parse(JSON.stringify(attempt)))).toEqual(attempt);
  expect(normalizeExamAttempt({ ...attempt, expiresAt: 999999 })).toBeNull();
});

test('all required sections decide the outcome even with a high overall score; expiry is snapshotted', () => {
  const attempt = createExamAttempt(syntheticSet(), 'code8', 2, () => true, false, 1000);
  expect(scoreExam(attempt, 1001)).toMatchObject({ score: 0, outcome: 'failed', reason: 'submitted' });
  attempt.answers.fill(0); attempt.answers[4] = 1; attempt.answers[5] = 1;
  expect(scoreExam(attempt, 121000)).toMatchObject({ score: 67, outcome: 'failed', reason: 'expired' });
  attempt.answers[4] = 0;
  expect(scoreExam(attempt, 2000).outcome).toBe('passed');
  attempt.answers.fill(0);
  expect(scoreExam(attempt, 2000)).toMatchObject({ score: 100, outcome: 'passed' });
  const preview = createExamAttempt(hmvTest1Preview, 'code10', 3, () => true, true);
  preview.answers = preview.set.questions.map(q => q.correctAnswer);
  expect(scoreExam(preview).outcome).toBe('provisional');
});

test('publication, configuration, answers, identities, media and target codes fail closed', () => {
  const set = syntheticSet();
  expect(validExamSet({ ...set, review: { status: 'approved', evidence: [] } })).toBe(false);
  expect(validExamSet({ ...set, questions: [...set.questions, set.questions[0]] })).toBe(false);
  expect(validExamSet({ ...set, configuration: { ...set.configuration, sections: [{ category: 'road_rules', questionCount: 6, minCorrect: 7, required: true }] } })).toBe(false);
  const q = set.questions[0];
  for (const change of [{ correctAnswer: 99 }, { optionIds: ['A', 'A', 'C'] }, { explanation: '' }, { review: 'legacy-published' }, { media: [{ id: 'unknown', version: '1', alt: '', sha256: 'invalid' }] }]) {
    expect(validExamSet({ ...set, questions: [{ ...q, ...change }, ...set.questions.slice(1)] })).toBe(false);
  }
  expect(() => createExamAttempt(set, 'code10', 3, () => true)).toThrow();
  const media = { id: 'synthetic-missing', version: '1', alt: 'Synthetic image', sha256: 'a'.repeat(64) };
  expect(() => createExamAttempt({ ...set, questions: [{ ...q, media: [media] }, ...set.questions.slice(1)] }, 'code8', 2, () => false)).toThrow();
});

test('set and dataset identities isolate reused question IDs and restored results use immutable content', () => {
  const a = syntheticSet(); const b = syntheticSet('synthetic-b', 3);
  expect(a.questions[0].ref.questionId).toBe(b.questions[0].ref.questionId);
  expect(questionKey(a.questions[0].ref)).not.toBe(questionKey(b.questions[0].ref));
  const attempt = createExamAttempt(a, 'code8', 2, () => true, false, 1000);
  attempt.answers.fill(0);
  const result = scoreExam(attempt, 5000);
  const key = examKey(a.id, a.version);
  const restored = normalizeExamState({ mockAttempts: { [key]: attempt }, mockHistory: [result, result], submittedMockIds: [] });
  expect(restored.mockHistory).toEqual([result]);
  expect(restored.mockAttempts).toEqual({});
  expect(restored.submittedMockIds).toEqual([attempt.id]);
  expect(normalizeExamState({ mockHistory: [{ ...result, score: 9 }] }).mockHistory).toEqual([]);
});
