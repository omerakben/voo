import { SessionType } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface TimerState {
  // Timer state
  timeRemaining: number; // in seconds
  totalTime: number; // total time for current session in seconds
  isRunning: boolean;
  isPaused: boolean;
  isActive: boolean; // computed from isRunning || isPaused
  currentSession: SessionType;
  sessionCount: number;
  completedSessions: number;

  // Current task
  activeTaskId: string | null;

  // Timer actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  skipSession: () => void;
  completeSession: () => void;
  setActiveTask: (taskId: string | null) => void;
  setTimeRemaining: (time: number) => void;

  // Utility
  getFormattedTime: () => string;
  getProgressPercentage: () => number;
}

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      // Initial state
      timeRemaining: 25 * 60, // 25 minutes
      totalTime: 25 * 60, // 25 minutes
      isRunning: false,
      isPaused: false,
      get isActive() {
        return this.isRunning || this.isPaused;
      },
      currentSession: "work",
      sessionCount: 0,
      completedSessions: 0,
      activeTaskId: null,

      // Actions
      startTimer: () => {
        set({ isRunning: true, isPaused: false });
      },

      pauseTimer: () => {
        set({ isRunning: false, isPaused: true });
      },

      resetTimer: () => {
        const { currentSession } = get();
        // Get settings from settings store
        const settingsStore =
          typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("pomodoro-settings") || "{}")
            : {};

        const workDuration = settingsStore.state?.workDuration || 25;
        const shortBreakDuration = settingsStore.state?.shortBreakDuration || 5;
        const longBreakDuration = settingsStore.state?.longBreakDuration || 15;

        let duration: number;
        switch (currentSession) {
          case "work":
            duration = workDuration * 60;
            break;
          case "shortBreak":
            duration = shortBreakDuration * 60;
            break;
          case "longBreak":
            duration = longBreakDuration * 60;
            break;
        }

        set({
          timeRemaining: duration,
          totalTime: duration,
          isRunning: false,
          isPaused: false,
        });
      },

      skipSession: () => {
        get().completeSession();
      },

      completeSession: () => {
        const { sessionCount, currentSession, completedSessions } = get();

        // Get settings from settings store
        const settingsStore =
          typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("pomodoro-settings") || "{}")
            : {};
        const longBreakInterval = settingsStore.state?.longBreakInterval || 4;
        const workDuration = settingsStore.state?.workDuration || 25;
        const shortBreakDuration = settingsStore.state?.shortBreakDuration || 5;
        const longBreakDuration = settingsStore.state?.longBreakDuration || 15;

        let nextSession: SessionType;
        let newSessionCount = sessionCount;

        if (currentSession === "work") {
          newSessionCount = sessionCount + 1;
          // Check if it's time for long break
          if (newSessionCount % longBreakInterval === 0) {
            nextSession = "longBreak";
          } else {
            nextSession = "shortBreak";
          }
        } else {
          nextSession = "work";
        }

        // Set duration for next session
        let duration: number;
        switch (nextSession) {
          case "work":
            duration = workDuration * 60;
            break;
          case "shortBreak":
            duration = shortBreakDuration * 60;
            break;
          case "longBreak":
            duration = longBreakDuration * 60;
            break;
        }

        set({
          currentSession: nextSession,
          sessionCount: newSessionCount,
          completedSessions: completedSessions + 1,
          timeRemaining: duration,
          isRunning: false,
          isPaused: false,
        });

        // Show notification
        if (
          typeof window !== "undefined" &&
          "Notification" in window &&
          Notification.permission === "granted"
        ) {
          const sessionName =
            currentSession === "work"
              ? "Work session"
              : currentSession === "shortBreak"
              ? "Short break"
              : "Long break";
          const nextSessionName =
            nextSession === "work"
              ? "work session"
              : nextSession === "shortBreak"
              ? "short break"
              : "long break";

          new Notification(`${sessionName} completed!`, {
            body: `Time to start your ${nextSessionName}`,
            icon: "/icons/icon-192x192.png",
            badge: "/icons/icon-192x192.png",
          });
        }
      },

      setActiveTask: (taskId: string | null) => {
        set({ activeTaskId: taskId });
      },

      setTimeRemaining: (time: number) => {
        set({ timeRemaining: time });
      },

      getFormattedTime: () => {
        const { timeRemaining } = get();
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        return `${minutes.toString().padStart(2, "0")}:${seconds
          .toString()
          .padStart(2, "0")}`;
      },

      getProgressPercentage: () => {
        const { timeRemaining, currentSession } = get();

        // Get settings from settings store
        const settingsStore =
          typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("pomodoro-settings") || "{}")
            : {};
        const workDuration = settingsStore.state?.workDuration || 25;
        const shortBreakDuration = settingsStore.state?.shortBreakDuration || 5;
        const longBreakDuration = settingsStore.state?.longBreakDuration || 15;

        let totalDuration: number;
        switch (currentSession) {
          case "work":
            totalDuration = workDuration * 60;
            break;
          case "shortBreak":
            totalDuration = shortBreakDuration * 60;
            break;
          case "longBreak":
            totalDuration = longBreakDuration * 60;
            break;
        }

        return ((totalDuration - timeRemaining) / totalDuration) * 100;
      },
    }),
    {
      name: "pomodoro-timer",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sessionCount: state.sessionCount,
        completedSessions: state.completedSessions,
        activeTaskId: state.activeTaskId,
        // Don't persist running state or time remaining
      }),
    }
  )
);
