import type { CurrentTest, DailyLearningActivity, GamificationState } from '@/types/models';
import { calendarDayDifference, localDateKey } from '@/utils/dates';
import { isFullyAnswered } from '@/utils/practiceRewards';

export const DAILY_MIN_ANSWERS = 5;
export const DAILY_BONUS_XP = 25;

// Only first-time full guided completions contribute. Replays and free sets do not.
export function rewardDailyActivity(
  game: GamificationState, activity: DailyLearningActivity, test: CurrentTest,
  firstCompletion: boolean, now = new Date(),
): { gamification: GamificationState; dailyLearningActivity: DailyLearningActivity } {
  const unchanged = { gamification: game, dailyLearningActivity: activity };
  if (!firstCompletion || !test.guidedLevelId || !isFullyAnswered(test)) return unchanged;
  const today = localDateKey(now);
  if ((activity.date && today < activity.date) || (game.lastActiveDate && today < game.lastActiveDate)) return unchanged;
  const current = activity.date === today ? activity : { date: today, levelIds: [], questionCount: 0 };
  if (current.levelIds.includes(test.guidedLevelId)) return unchanged;
  const dailyLearningActivity = {
    date: today, levelIds: [...current.levelIds, test.guidedLevelId],
    questionCount: current.questionCount + test.questions.length,
  };
  const diff = game.lastActiveDate ? calendarDayDifference(today, game.lastActiveDate) : Infinity;
  if (dailyLearningActivity.questionCount < DAILY_MIN_ANSWERS || diff <= 0) return { gamification: game, dailyLearningActivity };
  const streak = diff === 1 ? game.streak + 1 : 1;
  const badges = [...game.badges];
  if (streak >= 3 && !badges.includes('Streak 3')) badges.push('Streak 3');
  if (streak >= 7 && !badges.includes('Road Legend')) badges.push('Road Legend');
  return { dailyLearningActivity, gamification: { xp: game.xp + DAILY_BONUS_XP, streak, badges, lastActiveDate: today } };
}
