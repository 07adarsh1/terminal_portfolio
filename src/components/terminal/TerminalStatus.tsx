"use client";

import React, { useSyncExternalStore } from "react";
import { TERMINAL_CONSTANTS } from "@/terminal/constants";
import { isSoundEnabled, toggleSound } from "@/terminal/audio";
import { cn } from "@/lib/utils";

interface TerminalStatusProps {
  commandCount: number;
  className?: string;
}

function subscribeToSound(callback: () => void) {
  window.addEventListener("terminal-sound-change", callback);
  return () => window.removeEventListener("terminal-sound-change", callback);
}

export const TerminalStatus: React.FC<TerminalStatusProps> = ({
  commandCount,
  className,
}) => {
  const soundOn = useSyncExternalStore(
    subscribeToSound,
    () => isSoundEnabled(),
    () => false
  );

  return (
    <footer
      aria-label="Terminal status bar"
      className={cn(
        "flex items-center justify-between px-3 sm:px-4 py-1.5 bg-[#0D0D0D] border-t border-[#242424] text-[10px] sm:text-[11px] font-mono text-[#666666] select-none",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-[#A1A1A1] flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00]" aria-hidden="true" />
          <span>{TERMINAL_CONSTANTS.WORK_DIR}</span>
        </span>
        <span className="hidden md:inline">UTF-8</span>
        <span>{commandCount} commands</span>
        <button
          type="button"
          onClick={() => toggleSound()}
          aria-label="Toggle terminal mechanical audio feedback"
          className="hover:text-[#F2F2F2] cursor-pointer"
        >
          SOUND: {soundOn ? "ON" : "OFF"}
        </button>
      </div>

      <div className="flex items-center gap-3 text-[#A1A1A1]">
        <span className="hidden sm:inline">Tab: complete</span>
        <span className="hidden sm:inline">↑↓: history</span>
        <span className="text-[#C8FF00] font-semibold">{TERMINAL_CONSTANTS.KEYBOARD_SHORTCUT}</span>
      </div>
    </footer>
  );
};
