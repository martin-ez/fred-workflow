import type { CheckIn, Habit } from "./habits";

function isScheduled(habit: Habit, day: Date): boolean {
  const { schedule } = habit;
  return schedule.kind === "daily" || (schedule.kind === "weekdays" && schedule.days.includes(day.getDay()));
}

function weekOf(date: string): string {
  const day = new Date(date);
  day.setDate(day.getDate() - ((day.getDay() + 6) % 7));
  return day.toISOString().slice(0, 10);
}

function weeklyStreak(dates: string[], today: Date): number {
  const weeks = new Set(dates.map(weekOf));
  let streak = 0;
  for (let week = new Date(weekOf(today.toISOString())); ; week.setDate(week.getDate() - 7)) {
    if (!weeks.has(week.toISOString().slice(0, 10))) return streak;
    streak++;
  }
}

/** The habit's current streak: in days for daily and weekday habits, in weeks for weekly ones. */
export function currentStreak(habit: Habit, checkIns: CheckIn[], today: Date): number {
  const dates = checkIns.filter((c) => c.habitId === habit.id).map((c) => c.date);
  if (habit.schedule.kind === "weekly") return weeklyStreak(dates, today);
  const done = new Set(dates);
  let streak = 0;
  for (let day = new Date(today); ; day.setDate(day.getDate() - 1)) {
    if (!isScheduled(habit, day)) continue;
    if (!done.has(day.toISOString().slice(0, 10))) return streak;
    streak++;
  }
}
