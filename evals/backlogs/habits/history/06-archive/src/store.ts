import { openDB } from "idb";
import type { CheckIn, Habit } from "./habits";

const db = openDB("streaks", 1, {
  upgrade(db) {
    db.createObjectStore("habits", { keyPath: "id" });
    db.createObjectStore("checkIns", { keyPath: ["habitId", "date"] });
  },
});

export async function listHabits(): Promise<Habit[]> {
  return (await db).getAll("habits");
}

export async function saveHabit(habit: Habit): Promise<void> {
  await (await db).put("habits", habit);
}

export async function archiveHabit(habit: Habit, archived = true): Promise<void> {
  await saveHabit({ ...habit, archived });
}

export async function listCheckIns(): Promise<CheckIn[]> {
  return (await db).getAll("checkIns");
}

export async function checkIn(habitId: string, date: string): Promise<void> {
  await (await db).put("checkIns", { habitId, date });
}
