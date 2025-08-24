"use client";

import { Button } from "@/components/ui/Button";
import { useTimerStore } from "@/stores/timer-store";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";

interface TimerControlsProps {
  size?: "sm" | "md" | "lg";
}

export function TimerControls({ size = "md" }: TimerControlsProps) {
  const {
    isRunning,
    isPaused,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
  } = useTimerStore();

  const handlePlayPause = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  };

  // Size configurations for buttons
  const sizeConfig = {
    sm: {
      buttonSize: "sm" as const,
      iconSize: 16,
      spacing: "space-x-2",
    },
    md: {
      buttonSize: "md" as const,
      iconSize: 20,
      spacing: "space-x-3",
    },
    lg: {
      buttonSize: "lg" as const,
      iconSize: 24,
      spacing: "space-x-4",
    },
  };

  const config = sizeConfig[size];

  return (
    <div className={`flex items-center justify-center ${config.spacing}`}>
      {/* Reset Button */}
      <Button
        variant="outline"
        size={config.buttonSize}
        onClick={resetTimer}
        aria-label="Reset timer"
        className="transition-all duration-200 hover:scale-105"
      >
        <RotateCcw size={config.iconSize} />
      </Button>

      {/* Play/Pause Button - Primary action */}
      <Button
        variant="primary"
        size={config.buttonSize}
        onClick={handlePlayPause}
        aria-label={isRunning ? "Pause timer" : "Start timer"}
        className="min-w-[120px] transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-offset-2"
      >
        {isRunning ? (
          <>
            <Pause size={config.iconSize} className="mr-2" />
            Pause
          </>
        ) : (
          <>
            <Play size={config.iconSize} className="mr-2" />
            {isPaused ? "Resume" : "Start"}
          </>
        )}
      </Button>

      {/* Skip Button */}
      <Button
        variant="outline"
        size={config.buttonSize}
        onClick={skipSession}
        aria-label="Skip to next session"
        className="transition-all duration-200 hover:scale-105"
      >
        <SkipForward size={config.iconSize} />
      </Button>
    </div>
  );
}
