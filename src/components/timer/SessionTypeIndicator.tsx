"use client";

import { useSettingsStore } from "@/stores/settings-store";
import { useTimerStore } from "@/stores/timer-store";
import { Battery, Coffee, Focus } from "lucide-react";

export function SessionTypeIndicator() {
  const { currentSession, sessionCount, completedSessions } = useTimerStore();
  const { longBreakInterval } = useSettingsStore();

  // Calculate next session type
  const getNextSessionType = () => {
    if (currentSession === "work") {
      const nextSessionNumber = completedSessions + 1;
      return nextSessionNumber % longBreakInterval === 0
        ? "longBreak"
        : "shortBreak";
    }
    return "work";
  };

  const nextSession = getNextSessionType();

  // Session type configurations
  const sessionConfig = {
    work: {
      label: "Focus Time",
      icon: Focus,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      borderColor: "border-red-200 dark:border-red-800",
    },
    shortBreak: {
      label: "Short Break",
      icon: Coffee,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      borderColor: "border-green-200 dark:border-green-800",
    },
    longBreak: {
      label: "Long Break",
      icon: Battery,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
  };

  const currentConfig = sessionConfig[currentSession];
  const nextConfig = sessionConfig[nextSession];
  const CurrentIcon = currentConfig.icon;
  const NextIcon = nextConfig.icon;

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Current Session */}
      <div
        className={`flex items-center space-x-3 px-6 py-3 rounded-lg border ${currentConfig.bgColor} ${currentConfig.borderColor}`}
      >
        <CurrentIcon className={`${currentConfig.color} w-5 h-5`} />
        <div>
          <div className={`font-semibold ${currentConfig.color}`}>
            {currentConfig.label}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Session {sessionCount + 1}
          </div>
        </div>
      </div>

      {/* Session Progress Dots */}
      <div className="flex items-center space-x-2">
        {Array.from({ length: longBreakInterval }, (_, index) => {
          const sessionNumber = index + 1;
          const isCompleted =
            sessionNumber <= completedSessions % longBreakInterval;
          const isCurrent =
            sessionNumber === (completedSessions % longBreakInterval) + 1;

          return (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                isCompleted
                  ? "bg-red-500 dark:bg-red-400"
                  : isCurrent
                  ? "bg-red-300 dark:bg-red-600 ring-2 ring-red-500 dark:ring-red-400"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
              aria-label={`Session ${sessionNumber} ${
                isCompleted ? "completed" : isCurrent ? "current" : "pending"
              }`}
            />
          );
        })}
      </div>

      {/* Next Session Preview */}
      <div className="text-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
          Next up:
        </div>
        <div
          className={`flex items-center space-x-2 px-3 py-1 rounded-md ${nextConfig.bgColor}`}
        >
          <NextIcon className={`${nextConfig.color} w-4 h-4`} />
          <span className={`text-sm font-medium ${nextConfig.color}`}>
            {nextConfig.label}
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <div className="font-semibold text-gray-900 dark:text-gray-100">
            {completedSessions}
          </div>
          <div className="text-xs">Completed</div>
        </div>
        <div className="w-px h-8 bg-gray-300 dark:bg-gray-600" />
        <div className="text-center">
          <div className="font-semibold text-gray-900 dark:text-gray-100">
            {Math.floor(completedSessions / longBreakInterval)}
          </div>
          <div className="text-xs">Cycles</div>
        </div>
      </div>
    </div>
  );
}
