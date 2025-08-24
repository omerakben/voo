export interface Task {
  id: string;
  title: string;
  description?: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  priority: "low" | "medium" | "high";
  tags: string[];
}

export interface PomodoroSession {
  id: string;
  taskId?: string;
  type: "work" | "shortBreak" | "longBreak";
  duration: number;
  completedAt: Date;
  wasCompleted: boolean;
  interruptions: number;
}

export interface TimerSettings {
  workDuration: number; // in minutes
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number; // after how many work sessions
}

export interface AppSettings {
  theme: "light" | "dark" | "system";
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  volume: number;
}

export type SessionType = "work" | "shortBreak" | "longBreak";

export interface DailyStats {
  date: Date;
  completedSessions: number;
  totalFocusTime: number;
  tasksCompleted: number;
  streak: number;
}
