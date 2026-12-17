import { rewardDailyActivity } from '@/utils/dailyActivity';
import type { CurrentTest, DailyLearningActivity, GamificationState } from '@/types/models';
import { questionBank } from '@/utils/testEngine';

const attempt = (id: string, count: number): CurrentTest => ({
  id: `attempt-${id}`, guidedLevelId: id, questions: questionBank.slice(0, count),
  answers: questionBank.slice(0, count).map(q => q.correctAnswer), category: 'all', vehicleType: 'code8',
  currentIndex: 0, startedAt: 0, expiresAt: null,
});
const game: GamificationState = { xp: 0, streak: 0, badges: [], lastActiveDate: null };
const empty: DailyLearningActivity = { date: null, levelIds: [], questionCount: 0 };
const today = new Date(2026, 11, 16, 12);

test('1 + 2 + 3 first-time completed questions accumulate six and one 25 XP bonus', () => {
  const one = rewardDailyActivity(game, empty, attempt('one', 1), true, today);
  const two = rewardDailyActivity(one.gamification, one.dailyLearningActivity, attempt('two', 2), true, today);
  const three = rewardDailyActivity(two.gamification, two.dailyLearningActivity, attempt('three', 3), true, today);
  expect(two.gamification.xp).toBe(0);
  expect(three.dailyLearningActivity.questionCount).toBe(6);
  expect(three.gamification).toMatchObject({ xp: 25, streak: 1, lastActiveDate: '2026-12-16' });
  const duplicate = rewardDailyActivity(three.gamification, three.dailyLearningActivity, attempt('three', 3), true, today);
  expect(duplicate).toEqual(three);
  const extra = rewardDailyActivity(three.gamification, three.dailyLearningActivity, attempt('four', 4), true, today);
  expect(extra.gamification.xp).toBe(25);
});

test('replays on any day, free practice and partial submissions add no daily credit', () => {
  const test = attempt('one', 5);
  expect(rewardDailyActivity(game, empty, test, false, today).dailyLearningActivity).toEqual(empty);
  expect(rewardDailyActivity(game, empty, { ...test, guidedLevelId: undefined }, true, today).gamification).toEqual(game);
  expect(rewardDailyActivity(game, empty, { ...test, answers: [0, null] }, true, today).dailyLearningActivity).toEqual(empty);
});

test('calendar rollover, streaks, gaps, historical rewards and backwards clocks remain safe', () => {
  const old = { ...game, xp: 500, streak: 6, badges: ['Streak 3'], lastActiveDate: '2026-12-15' };
  const result = rewardDailyActivity(old, empty, attempt('one', 5), true, today);
  expect(result.gamification).toMatchObject({ xp: 525, streak: 7, badges: ['Streak 3', 'Road Legend'] });
  expect(rewardDailyActivity(result.gamification, result.dailyLearningActivity, attempt('two', 5), true, new Date(2026, 11, 14))).toEqual(result);
  const gap = rewardDailyActivity(result.gamification, result.dailyLearningActivity, attempt('two', 5), true, new Date(2026, 11, 19));
  expect(gap.gamification).toMatchObject({ xp: 550, streak: 1 });
  expect(gap.dailyLearningActivity.levelIds).toEqual(['two']);
  expect(rewardDailyActivity(result.gamification, empty, attempt('new', 5), true, today).gamification.xp).toBe(525);
});
