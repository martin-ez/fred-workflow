export type Schedule =
  | { kind: "daily" }
  | { kind: "weekdays"; days: number[] };

export interface Habit {
  id: string;
  name: string;
  schedule: Schedule;
  archived: boolean;
  createdAt: string;
}

export interface CheckIn {
  habitId: string;
  date: string;
}
