import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { getQuickPlayLevel, guidedLevelForAttempt, isGuidedLevelSnapshot, legacyQuickPlayLevels, levelAcceptsQuestions, nextQuickPlayLevel, questionsForLevel, questionsForReplay, quickPlayLevels, snapshotForLevel } from '@/utils/quickPlayPath';

const state = () => useAppStore.getState();
beforeEach(() => useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true }));

test('active guided levels have fixed, purposeful question sets from published content', () => {
  expect(quickPlayLevels.slice(0, 5).map(level => level.count)).toEqual([1, 2, 3, 4, 5]);
  for (const [index, level] of quickPlayLevels.entries()) {
    expect(level.questionIds).toHaveLength(level.count);
    expect(level.order).toBe(index + 1);
    expect(level.contentVersion).toBeTruthy();
    expect(level.availability).toBe('available');
    expect(level.rewardPolicy).toBe('guided-performance-v1');
    expect(level.stage).toBe('Foundation');
    expect(level.objective).toBeTruthy();
    expect(level.knowledgeAreas?.length).toBeGreaterThan(0);
    const questions = questionsForLevel(level);
    expect(questions).toHaveLength(level.count);
    expect(levelAcceptsQuestions(level, questions)).toBe(true);
    expect(questionsForLevel(level)).toEqual(questions);
    if (questions.length > 1) expect(levelAcceptsQuestions(level, [...questions].reverse())).toBe(false);
  }
  expect(questionsForLevel({ id: 'synthetic-missing', title: 'Missing fixture', count: 1, category: 'all', questionIds: ['missing'] })).toEqual([]);
  expect(nextQuickPlayLevel(quickPlayLevels.map(level => level.id))).toBeUndefined();
});

test('former random review levels remain recognized without extending the curated path', () => {
  expect(quickPlayLevels).toHaveLength(5);
  expect(legacyQuickPlayLevels.map(level => level.id)).toEqual([7, 10, 15, 20, 30, 50].map(count => `qp-v1-review-${count}`));
  expect(nextQuickPlayLevel(['qp-v1-review-7'])?.id).toBe(quickPlayLevels[0].id);

  const legacy = legacyQuickPlayLevels[0];
  expect(legacy.availability).toBe('archived');
  const questions = questionsForLevel(legacy);
  expect(questionsForReplay(legacy, [])).toEqual([]);
  expect(questionsForReplay(legacy, [{
    id: 'legacy-result',
    date: '2026-12-16T10:00:00.000Z',
    category: 'all',
    totalQuestions: legacy.count,
    correctAnswers: 3,
    score: Math.round(3 / legacy.count * 100),
    vehicleType: 'code8',
    guidedLevelId: legacy.id,
    questions,
    answers: new Array(legacy.count).fill(0),
  }])).toEqual(questions);
});

test('empty or partial guided submissions do not advance; complete low scores advance and reward once', () => {
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  const start = () => state().startTest(level.category, questions, 'code10', level.id);
  start();
  state().submitTest();
  expect(state().completedQuickPlayLevels).toEqual([]);
  expect(state().gamification.xp).toBe(0);
  const id = start();
  state().answerQuestion(0, (questions[0].correctAnswer + 1) % questions[0].options.length);
  const result = state().submitTest(id);
  expect(result).toMatchObject({ score: 0, guidedLevelId: level.id });
  expect(state().completedQuickPlayLevels).toEqual([level.id]);
  expect(state().gamification.xp).toBe(5);
  expect(state().gamification.lastActiveDate).toBeNull();
  const replay = start();
  state().answerQuestion(0, questions[0].correctAnswer);
  state().submitTest(replay);
  state().submitTest(replay);
  expect(state().completedQuickPlayLevels).toEqual([level.id]);
  expect(state().gamification.xp).toBe(5);
  const second = quickPlayLevels[1];
  const secondQuestions = questionsForLevel(second);
  state().startTest(second.category, secondQuestions, 'code10', second.id);
  state().answerQuestion(0, secondQuestions[0].correctAnswer);
  state().submitTest();
  expect(state().completedQuickPlayLevels).toEqual([level.id]);
  expect(state().gamification.xp).toBe(5);
});

test('a completed five-question guided replay earns neither completion nor daily XP', () => {
  useAppStore.setState({
    completedQuickPlayLevels: quickPlayLevels.slice(0, 5).map(level => level.id),
    gamification: { xp: 200, streak: 0, badges: [], lastActiveDate: null },
  });
  const level = quickPlayLevels[4];
  const questions = questionsForLevel(level);
  for (let repeat = 0; repeat < 2; repeat++) {
    const id = state().startTest(level.category, questions, 'code8', level.id);
    questions.forEach((q, i) => state().answerQuestion(i, q.correctAnswer));
    state().submitTest(id);
    state().submitTest(id);
    expect(state().gamification.xp).toBe(200);
    expect(state().dailyLearningActivity.questionCount).toBe(0);
  }
});

test('skipping ahead or mislabelling a set is rejected while free practice stays open', () => {
  const level = quickPlayLevels[1];
  const questions = questionsForLevel(level);
  expect(() => state().startTest(level.category, questions, 'code1', level.id)).toThrow();
  expect(() => state().startTest(level.category, questions, 'code1', 'unknown')).toThrow();
  expect(() => state().startTest('all', questions, 'code1', quickPlayLevels[0].id)).toThrow();
  state().startTest(level.category, questions, 'code1');
  expect(state().currentTest?.guidedLevelId).toBeUndefined();
  expect(state().selectedVehicleType).toBe('code8');
});

test('legacy extended-review completions are preserved for saved replay, but cannot be newly skipped into', () => {
  const legacy = legacyQuickPlayLevels[0];
  const questions = questionsForLevel(legacy);
  expect(() => state().startTest(legacy.category, questions, 'code8', legacy.id)).toThrow();
  useAppStore.setState({ completedQuickPlayLevels: [legacy.id] });
  expect(() => state().startTest(legacy.category, questions, 'code8', legacy.id)).not.toThrow();

  const restored = normalizeSavedState({ completedQuickPlayLevels: [legacy.id] });
  expect(restored.completedQuickPlayLevels).toEqual([legacy.id]);
});

test('legacy data gains no inferred levels; guided state survives restore and confirmed reset clears it', async () => {
  const legacy = normalizeSavedState({ gamification: { xp: 1000, streak: 7, badges: ['Road Legend'] } });
  expect(legacy.completedQuickPlayLevels).toEqual([]);
  expect(legacy.gamification.xp).toBe(1000);
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  state().startTest(level.category, questions, 'code8', level.id);
  state().answerQuestion(0, questions[0].correctAnswer);
  const saved = JSON.parse(JSON.stringify(state()));
  useAppStore.setState(normalizeSavedState(saved));
  expect(state().gamification.xp).toBe(0);
  expect(guidedLevelForAttempt(state().currentTest!)?.id).toBe(level.id);
  state().submitTest();
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  expect(state().completedQuickPlayLevels).toEqual([level.id]);
  expect(state().gamification.xp).toBe(10);
  expect(nextQuickPlayLevel(state().completedQuickPlayLevels)?.id).toBe(quickPlayLevels[1].id);
  expect(getQuickPlayLevel('unknown')).toBeUndefined();
  const invalid = normalizeSavedState({ ...saved, currentTest: { ...saved.currentTest, guidedLevelId: 'unknown' } });
  expect(invalid.currentTest).toBeNull(); // Untimed saves require valid guided identity/snapshot.
  await state().resetProgress();
  expect(state().completedQuickPlayLevels).toEqual([]);
});

test('level identity, version, objective and ordered questions survive submission and restoration', () => {
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  state().startTest(level.category, questions, 'code1', level.id);
  const snapshot = state().currentTest!.guidedLevelSnapshot;
  expect(snapshot).toEqual(snapshotForLevel(level));
  expect(isGuidedLevelSnapshot(snapshot, level.id, questions)).toBe(true);
  expect(isGuidedLevelSnapshot({ ...snapshot, questionIds: ['different'] }, level.id, questions)).toBe(false);
  expect(isGuidedLevelSnapshot(null, level.id, questions)).toBe(false);
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(state()))));
  state().answerQuestion(0, questions[0].correctAnswer);
  const result = state().submitTest();
  expect(result?.guidedLevelSnapshot).toEqual(snapshot);
  expect(normalizeSavedState(JSON.parse(JSON.stringify(state()))).testHistory[0].guidedLevelSnapshot).toEqual(snapshot);
});

test('unrecognized saved level versions remain resumable without being reinterpreted or rewarded as free practice', () => {
  const level = quickPlayLevels[0];
  const questions = questionsForLevel(level);
  state().startTest(level.category, questions, 'code8', level.id);
  const saved = JSON.parse(JSON.stringify(state()));
  saved.currentTest.guidedLevelSnapshot.contentVersion = 'historical-fixture';
  saved.gamification.xp = 321;
  useAppStore.setState(normalizeSavedState(saved));
  expect(state().currentTest?.guidedLevelSnapshot?.contentVersion).toBe('historical-fixture');
  expect(guidedLevelForAttempt(state().currentTest!)).toBeUndefined();
  state().answerQuestion(0, questions[0].correctAnswer);
  const result = state().submitTest();
  expect(result?.guidedLevelSnapshot?.contentVersion).toBe('historical-fixture');
  expect(state().gamification.xp).toBe(321);
  expect(state().completedQuickPlayLevels).toEqual([]);
});

test('growing and temporarily unavailable catalogues retain more than 100 completion IDs without inferred rewards', () => {
  const ids = Array.from({ length: 125 }, (_, i) => `qp-future-${i}`);
  const restored = normalizeSavedState({ completedQuickPlayLevels: [...ids, ids[0], null, 'invalid id'], gamification: { xp: 900 } });
  expect(restored.completedQuickPlayLevels).toEqual(ids);
  expect(restored.gamification.xp).toBe(900);
  expect(nextQuickPlayLevel(restored.completedQuickPlayLevels)?.id).toBe(quickPlayLevels[0].id);
});
