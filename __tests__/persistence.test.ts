import { normalizeSavedState, normalizeCurrentTest } from '@/utils/persistedState';
import { questionBank, scoreTest, TEST_DURATION_MS } from '@/utils/testEngine';
import { calendarDayDifference, localDateKey } from '@/utils/dates';
import type { CurrentTest } from '@/types/models';
import { categoryStats } from '@/utils/progress';

const now = new Date('2026-11-15T10:00:00Z').getTime();
const session: CurrentTest = {
  id: 'saved', questions: [questionBank[0], questionBank[3]], answers: [null, 0],
  category: 'all', vehicleType: 'code8', startedAt: now, expiresAt: now + TEST_DURATION_MS, currentIndex: 1,
};

test('older installations retain onboarding and gain a learner profile', () => {
  expect(normalizeSavedState({ onboardingCompleted: true, gamification: { xp: 200 } })).toMatchObject({
    onboardingCompleted: true, userProfile: 'learner', gamification: { xp: 200, badges: [], streak: 0 },
  });
});
test.each([null, 7, [], 'invalid', { selectedVehicleType: 'truck', testHistory: {}, gamification: { xp: -3, streak: 'broken', badges: 5 } }])('malformed persisted data recovers to safe defaults: %p', (value) => {
  const state = normalizeSavedState(value);
  expect(state.selectedVehicleType).toBe('code8');
  expect(state.gamification).toMatchObject({ xp: 0, streak: 0, badges: [] });
  expect(state.testHistory).toEqual([]);
  expect(state.currentTest).toBeNull();
});
test('unfinished sessions preserve answers, current position and absolute deadline', () => {
  expect(normalizeCurrentTest(JSON.parse(JSON.stringify(session)))).toEqual(session);
});
test.each([
  { ...session, questions: [] }, { ...session, answers: [null] },
  { ...session, answers: [99, 0] }, { ...session, expiresAt: 'tomorrow' },
  { ...session, vehicleType: 'invalid' }, { ...session, expiresAt: now + TEST_DURATION_MS * 2 },
])('invalid saved sessions are dropped: %p', (value) => {
  expect(normalizeCurrentTest(value)).toBeNull();
});
test('invalid results are dropped and malformed review data is removed', () => {
  const result = scoreTest(session, now + 1000);
  const restored = normalizeSavedState({ testHistory: [{ score: 100 }, { ...result, answers: [800, null], weakAreas: 6 }] });
  expect(restored.testHistory).toHaveLength(1);
  expect(restored.testHistory[0].answers).toBeUndefined();
  expect(restored.testHistory[0].questions).toBeUndefined();
  expect(restored.testHistory[0].weakAreas).toEqual([]);
});
test('mixed sets contribute to their actual topic scores', () => {
  const stats = categoryStats([scoreTest(session, now + 1000)]);
  expect(stats.road_rules.score).toBe(0);
  expect(stats.road_signs.score).toBe(100);
  expect(stats.all).toBeUndefined();
});
test('local dates and calendar differences work across month and year boundaries', () => {
  expect(localDateKey(new Date(2026, 0, 2, 0, 1))).toBe('2026-01-02');
  expect(calendarDayDifference('2027-01-01', '2026-12-31')).toBe(1);
  expect(calendarDayDifference('2026-03-01', '2026-02-28')).toBe(1);
});
