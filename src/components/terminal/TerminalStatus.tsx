import React from "react";
import { TERMINAL_CONSTANTS } from "@/terminal/constants";
import { cn } from "@/lib/utils";

interface TerminalStatusProps {
  commandCount: number;
  className?: string;
}

export const TerminalStatus: React.FC<TerminalStatusProps> = ({
  commandCount,
  className,
}) => {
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
        <span>{commandCount} commands executed</span>
      </div>

      <div className="flex items-center gap-3 text-[#A1A1A1]">
        <span className="hidden sm:inline">Tab: complete</span>
        <span className="hidden sm:inline">↑↓: history</span>
        <span className="text-[#C8FF00] font-semibold">{TERMINAL_CONSTANTS.KEYBOARD_SHORTCUT}</span>
      </div>
    </footer>
  );
};
