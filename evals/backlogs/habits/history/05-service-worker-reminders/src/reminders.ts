import type { Habit } from "./habits";

/** Schedules the habit's daily reminder with the service worker. */
export async function scheduleReminder(habit: Habit, time: string): Promise<void> {
  const registration = await navigator.serviceWorker.ready;
  registration.active?.postMessage({ type: "schedule", habitId: habit.id, name: habit.name, time });
}
