import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { performanceKey, normalizeQuickPlayPerformance } from '@/utils/quickPlayPerformance';
import { questionsForLevel, quickPlayLevels } from '@/utils/quickPlayPath';
import { performanceStars } from '@/utils/practiceRewards';
import { TEST_DURATION_MS } from '@/utils/testEngine';

const state = () => useAppStore.getState();
const level = quickPlayLevels[0];
const questions = questionsForLevel(level);
const complete = (correct: boolean) => {
  const id = state().startTest(level.category, questions, 'code8', level.id);
  state().answerQuestion(0, correct ? questions[0].correctAnswer : (questions[0].correctAnswer + 1) % questions[0].options.length);
  return state().submitTest(id)!;
};
beforeEach(() => useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true }));

test('replays improve stars and best score without reducing the best or adding XP; first mistakes survive', () => {
  const first = complete(false);
  const best = complete(true);
  const latest = complete(false);
  const record = state().quickPlayPerformance[performanceKey(level.id)];
  expect(record.firstResult.id).toBe(first.id);
  expect(record.bestResult.id).toBe(best.id);
  expect(record.latestResult.id).toBe(latest.id);
  expect(record.attemptIds).toHaveLength(3);
  expect(performanceStars(record.bestResult.score)).toBe(3);
  expect(record.questions[questions[0].id]).toMatchObject({ latestCorrect: false, firstMistake: { attemptId: first.id } });
  expect(state().gamification.xp).toBe(5);
  const restored = normalizeSavedState(JSON.parse(JSON.stringify(state())));
  expect(restored.quickPlayPerformance).toEqual(state().quickPlayPerformance);
});

test('history clearing preserves performance and duplicate protection; confirmed reset removes it', async () => {
  const first = complete(false);
  const id = state().startTest(level.category, questions, 'code8', level.id);
  state().answerQuestion(0, questions[0].correctAnswer);
  const stale = state().currentTest;
  state().submitTest(id);
  state().clearHistory();
  useAppStore.setState(normalizeSavedState({ ...state(), currentTest: stale }));
  state().submitTest(id);
  const record = state().quickPlayPerformance[performanceKey(level.id)];
  expect(record.attemptIds).toHaveLength(2);
  expect(record.firstResult.id).toBe(first.id);
  expect(record.questions[questions[0].id].latestCorrect).toBe(true);
  expect(record.questions[questions[0].id].firstMistake).toBeDefined();
  expect(state().gamification.xp).toBe(5);
  await state().resetProgress();
  expect(state().quickPlayPerformance).toEqual({});
});

test('migration seeds only known retained complete snapshots, not XP or unavailable history', () => {
  const result = complete(true);
  const old = { ...result, guidedLevelSnapshot: undefined, guidedRewardPolicy: undefined };
  const restored = normalizeSavedState({ testHistory: [old], gamification: { xp: 999 }, completedQuickPlayLevels: [level.id] });
  expect(restored.quickPlayPerformance[performanceKey(level.id)].historyBasis).toBe('retained-history-and-new');
  expect(restored.gamification.xp).toBe(999);
  expect(restored.dailyLearningActivity.questionCount).toBe(0);
  expect(normalizeQuickPlayPerformance({ broken: { firstResult: {} } }, [])).toEqual({});
  expect(normalizeQuickPlayPerformance(null, [{ ...old, answers: [null] }])).toEqual({});
  expect(normalizeQuickPlayPerformance(null, [{ ...result, category: 'all' }])).toEqual({});
});

test('new guided attempts have no countdown but historical timed attempts retain their deadline and reward policy', () => {
  state().startTest(level.category, questions, 'code8', level.id);
  expect(state().currentTest?.expiresAt).toBeNull();
  const saved = JSON.parse(JSON.stringify(state()));
  saved.currentTest.expiresAt = saved.currentTest.startedAt + TEST_DURATION_MS;
  delete saved.currentTest.guidedRewardPolicy;
  delete saved.currentTest.guidedLevelSnapshot;
  useAppStore.setState(normalizeSavedState(saved));
  expect(state().currentTest?.expiresAt).toBe(saved.currentTest.expiresAt);
  state().answerQuestion(0, questions[0].correctAnswer);
  state().submitTest();
  expect(state().gamification.xp).toBe(60);
});

test('restoration preserves partial daily accumulation and does not replay its bonus', () => {
  for (const level of quickPlayLevels.slice(0, 2)) {
    const questions = questionsForLevel(level);
    state().startTest(level.category, questions, 'code8', level.id);
    questions.forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
    state().submitTest();
  }
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  expect(state().dailyLearningActivity.questionCount).toBe(3);
  expect(state().gamification.xp).toBe(30);
  const third = quickPlayLevels[2];
  const thirdQuestions = questionsForLevel(third);
  state().startTest(third.category, thirdQuestions, 'code8', third.id);
  thirdQuestions.forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
  state().submitTest();
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  expect(state().dailyLearningActivity.questionCount).toBe(6);
  expect(state().gamification.xp).toBe(85);
  expect(normalizeSavedState({ dailyLearningActivity: { date: '2026-12-16', levelIds: [], questionCount: 999 } }).dailyLearningActivity.questionCount).toBe(0);
});

test('a mistake between two correct completions survives normalization even outside summary results', () => {
  complete(true); const wrong = complete(false); complete(true);
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify({ ...state(), testHistory: [] }))));
  const record = state().quickPlayPerformance[performanceKey(level.id)];
  expect(record.questions[questions[0].id]).toMatchObject({ latestCorrect: true, firstMistake: { attemptId: wrong.id } });
});
