import { listHabits } from "./store";

/** Checks every minute whether a habit's reminder is due, while the tab is open. */
export function startReminders(): void {
  setInterval(async () => {
    const now = new Date().toTimeString().slice(0, 5);
    for (const habit of await listHabits()) {
      if (now === "20:00") new Notification(`Time to check in: ${habit.name}`);
    }
  }, 60_000);
}
