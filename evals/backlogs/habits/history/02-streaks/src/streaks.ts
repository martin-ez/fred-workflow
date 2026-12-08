import type { CheckIn, Habit } from "./habits";

function isScheduled(habit: Habit, day: Date): boolean {
  const { schedule } = habit;
  return schedule.kind === "daily" || schedule.days.includes(day.getDay());
}

/** The run of consecutive scheduled days checked in, up to today. */
export function currentStreak(habit: Habit, checkIns: CheckIn[], today: Date): number {
  const done = new Set(checkIns.filter((c) => c.habitId === habit.id).map((c) => c.date));
  let streak = 0;
  for (let day = new Date(today); ; day.setDate(day.getDate() - 1)) {
    if (!isScheduled(habit, day)) continue;
    const key = day.toISOString().slice(0, 10);
    if (!done.has(key)) return streak;
    streak++;
  }
}
