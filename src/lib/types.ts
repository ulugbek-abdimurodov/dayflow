export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  name: string;
  duration: number;
  priority: Priority;
}

export interface FixedEvent {
  id: string;
  name: string;
  startTime: string;
  duration: number;
}

export interface ScheduledTask {
  name: string;
  startTime: string;
  endTime: string;
}
