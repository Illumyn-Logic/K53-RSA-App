import type { CurrentTest, GamificationState } from '@/types/models';
import { calendarDayDifference, localDateKey } from '@/utils/dates';

export const DAILY_MIN_ANSWERS = 5;
export const DAILY_BONUS_XP = 25;

// Called only within the atomic practice submission. Old history is never replayed.
export function rewardDailyActivity(game: GamificationState, test: CurrentTest): GamificationState {
  if (test.questions.length < DAILY_MIN_ANSWERS || test.answers.some((answer) => answer === null)) return game;
  const today = localDateKey();
  const diff = game.lastActiveDate ? calendarDayDifference(today, game.lastActiveDate) : Infinity;
  if (diff <= 0) return game;
  const streak = diff === 1 ? game.streak + 1 : 1;
  const badges = [...game.badges];
  if (streak >= 3 && !badges.includes('Streak 3')) badges.push('Streak 3');
  if (streak >= 7 && !badges.includes('Road Legend')) badges.push('Road Legend');
  return { xp: game.xp + DAILY_BONUS_XP, streak, badges, lastActiveDate: today };
}
