import { AppSettings, TimerSettings } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface SettingsState extends TimerSettings, AppSettings {
  updateTimerSettings: (settings: Partial<TimerSettings>) => void;
  updateAppSettings: (settings: Partial<AppSettings>) => void;
  resetToDefaults: () => void;
}

const defaultTimerSettings: TimerSettings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
};

const defaultAppSettings: AppSettings = {
  theme: "system",
  soundEnabled: true,
  notificationsEnabled: true,
  autoStartBreaks: false,
  autoStartWork: false,
  volume: 0.7,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // Default settings
      ...defaultTimerSettings,
      ...defaultAppSettings,

      updateTimerSettings: (settings: Partial<TimerSettings>) => {
        set((state) => ({ ...state, ...settings }));
      },

      updateAppSettings: (settings: Partial<AppSettings>) => {
        set((state) => ({ ...state, ...settings }));
      },

      resetToDefaults: () => {
        set({
          ...defaultTimerSettings,
          ...defaultAppSettings,
        });
      },
    }),
    {
      name: "pomodoro-settings",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
