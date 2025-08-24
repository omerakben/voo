"use client";

import { useSettingsStore } from "@/stores/settings-store";
import { useTimerStore } from "@/stores/timer-store";
import { useCallback, useEffect } from "react";
import { SessionTypeIndicator } from "./SessionTypeIndicator";
import { TimerControls } from "./TimerControls";
import { TimerDisplay } from "./TimerDisplay";

export function PomodoroTimer() {
  const {
    timeRemaining,
    isRunning,
    setTimeRemaining,
    completeSession,
    resetTimer,
  } = useTimerStore();

  const { soundEnabled, notificationsEnabled } = useSettingsStore();

  // Timer countdown logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      // Session completed
      completeSession();
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timeRemaining, setTimeRemaining, completeSession]);

  // Notification handling
  const showNotification = useCallback(
    (title: string, body: string, icon?: string) => {
      // Desktop notification
      if (notificationsEnabled && "Notification" in window) {
        if (Notification.permission === "granted") {
          new Notification(title, {
            body,
            icon: icon || "/favicon.ico",
            badge: "/favicon.ico",
          });
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission().then((permission) => {
            if (permission === "granted") {
              new Notification(title, {
                body,
                icon: icon || "/favicon.ico",
                badge: "/favicon.ico",
              });
            }
          });
        }
      }

      // Sound notification
      if (soundEnabled) {
        // Create audio element for notification sound
        const audio = new Audio("/notification.mp3"); // We'll need to add this file
        audio.play().catch((error) => {
          console.log("Could not play notification sound:", error);
        });
      }
    },
    [notificationsEnabled, soundEnabled]
  );

  // Session completion notifications
  useEffect(() => {
    if (timeRemaining === 0) {
      const { currentSession } = useTimerStore.getState();

      switch (currentSession) {
        case "work":
          showNotification(
            "Work Session Complete! 🎉",
            "Great job! Time for a well-deserved break."
          );
          break;
        case "shortBreak":
          showNotification(
            "Break Complete! ⚡",
            "Ready to get back to focus mode?"
          );
          break;
        case "longBreak":
          showNotification(
            "Long Break Complete! 🚀",
            "You're refreshed and ready for the next cycle!"
          );
          break;
      }
    }
  }, [timeRemaining, showNotification]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only trigger if not typing in an input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (event.code) {
        case "Space":
          event.preventDefault();
          const { isRunning, startTimer, pauseTimer } =
            useTimerStore.getState();
          if (isRunning) {
            pauseTimer();
          } else {
            startTimer();
          }
          break;
        case "KeyR":
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            resetTimer();
          }
          break;
        case "KeyS":
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            const { skipSession } = useTimerStore.getState();
            skipSession();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [resetTimer]);

  // Page title updates
  useEffect(() => {
    const { currentSession } = useTimerStore.getState();
    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    };

    const sessionLabel =
      currentSession === "work"
        ? "Focus"
        : currentSession === "shortBreak"
        ? "Break"
        : "Long Break";

    if (isRunning) {
      document.title = `${formatTime(
        timeRemaining
      )} - ${sessionLabel} | Pomodoro`;
    } else {
      document.title = "Pomodoro Timer";
    }

    return () => {
      document.title = "Pomodoro Timer";
    };
  }, [timeRemaining, isRunning]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 space-y-8">
      {/* Main Timer Display */}
      <div className="flex flex-col items-center space-y-8">
        <TimerDisplay size="lg" />
        <TimerControls size="lg" />
      </div>

      {/* Session Info & Progress */}
      <SessionTypeIndicator />

      {/* Keyboard Shortcuts Info */}
      <div className="text-center space-y-2 text-sm text-gray-500 dark:text-gray-400">
        <div className="font-medium">Keyboard Shortcuts:</div>
        <div className="flex flex-wrap justify-center gap-4 text-xs">
          <span>
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
              Space
            </kbd>{" "}
            Play/Pause
          </span>
          <span>
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
              Ctrl+R
            </kbd>{" "}
            Reset
          </span>
          <span>
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
              Ctrl+S
            </kbd>{" "}
            Skip
          </span>
        </div>
      </div>
    </div>
  );
}

export default PomodoroTimer;
