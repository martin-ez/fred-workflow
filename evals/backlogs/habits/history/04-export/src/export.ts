import type { CheckIn, Habit } from "./habits";

/** One row per scheduled day since each habit was created: date, habit, done. */
export function exportCsv(habits: Habit[], checkIns: CheckIn[], today: Date): string {
  const done = new Set(checkIns.map((c) => `${c.habitId}|${c.date}`));
  const rows = ["date,habit,done"];
  for (const habit of habits) {
    for (let day = new Date(habit.createdAt); day <= today; day.setDate(day.getDate() + 1)) {
      const date = day.toISOString().slice(0, 10);
      rows.push(`${date},${JSON.stringify(habit.name)},${done.has(`${habit.id}|${date}`) ? "yes" : "no"}`);
    }
  }
  return rows.join("\n");
}
