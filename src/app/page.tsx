"use client";

import { Header } from "@/components/layout/Header";
import { PomodoroTimer } from "@/components/timer/PomodoroTimer";
import { useState } from "react";

export default function HomePage() {
  const [showSettings, setShowSettings] = useState(false);

  const handleSettingsClick = () => {
    setShowSettings(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header onSettingsClick={handleSettingsClick} />

      <main className="relative">
        <PomodoroTimer />
      </main>

      {/* Settings Modal - TODO: Implement settings modal */}
      {showSettings && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Settings
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Settings panel coming soon...
            </p>
            <button
              onClick={() => setShowSettings(false)}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
