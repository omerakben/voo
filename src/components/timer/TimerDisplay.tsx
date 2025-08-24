"use client";

import { formatTime } from "@/lib/utils";
import { useTimerStore } from "@/stores/timer-store";

interface TimerDisplayProps {
  size?: "sm" | "md" | "lg";
}

export function TimerDisplay({ size = "lg" }: TimerDisplayProps) {
  const { timeRemaining, totalTime, isActive, currentSession } =
    useTimerStore();

  // Calculate progress percentage for circular progress
  const progress =
    totalTime > 0 ? ((totalTime - timeRemaining) / totalTime) * 100 : 0;

  // Size configurations
  const sizeConfig = {
    sm: {
      container: "w-32 h-32",
      svg: "w-32 h-32",
      strokeWidth: 4,
      radius: 58,
      fontSize: "text-lg",
    },
    md: {
      container: "w-48 h-48",
      svg: "w-48 h-48",
      strokeWidth: 6,
      radius: 90,
      fontSize: "text-2xl",
    },
    lg: {
      container: "w-64 h-64",
      svg: "w-64 h-64",
      strokeWidth: 8,
      radius: 120,
      fontSize: "text-4xl",
    },
  };

  const config = sizeConfig[size];
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Dynamic colors based on session type
  const getSessionColors = () => {
    switch (currentSession) {
      case "work":
        return {
          primary: "stroke-red-500",
          background: "stroke-red-100 dark:stroke-red-900",
          text: "text-red-600 dark:text-red-400",
          glow: "drop-shadow-red-500",
        };
      case "shortBreak":
        return {
          primary: "stroke-green-500",
          background: "stroke-green-100 dark:stroke-green-900",
          text: "text-green-600 dark:text-green-400",
          glow: "drop-shadow-green-500",
        };
      case "longBreak":
        return {
          primary: "stroke-blue-500",
          background: "stroke-blue-100 dark:stroke-blue-900",
          text: "text-blue-600 dark:text-blue-400",
          glow: "drop-shadow-blue-500",
        };
      default:
        return {
          primary: "stroke-gray-500",
          background: "stroke-gray-100 dark:stroke-gray-900",
          text: "text-gray-600 dark:text-gray-400",
          glow: "drop-shadow-gray-500",
        };
    }
  };

  const colors = getSessionColors();

  return (
    <div className={`relative ${config.container} mx-auto`}>
      {/* Circular Progress Ring */}
      <svg
        className={`${config.svg} transform -rotate-90`}
        viewBox="0 0 256 256"
      >
        {/* Background circle */}
        <circle
          cx="128"
          cy="128"
          r={config.radius}
          fill="none"
          className={colors.background}
          strokeWidth={config.strokeWidth}
        />

        {/* Progress circle */}
        <circle
          cx="128"
          cy="128"
          r={config.radius}
          fill="none"
          className={`${
            colors.primary
          } transition-all duration-1000 ease-linear ${
            isActive ? colors.glow : ""
          }`}
          strokeWidth={config.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>

      {/* Timer Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div
          className={`font-mono font-bold ${config.fontSize} ${colors.text}`}
        >
          {formatTime(timeRemaining)}
        </div>

        {size === "lg" && (
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2 capitalize">
            {currentSession === "shortBreak"
              ? "Short Break"
              : currentSession === "longBreak"
              ? "Long Break"
              : "Focus Time"}
          </div>
        )}
      </div>

      {/* Pulse animation when active */}
      {isActive && (
        <div
          className={`absolute inset-0 rounded-full animate-ping ${colors.primary.replace(
            "stroke-",
            "bg-"
          )} opacity-20`}
        />
      )}
    </div>
  );
}
