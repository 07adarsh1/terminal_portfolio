import React from "react";
import { Terminal, Command } from "lucide-react";
import { TERMINAL_CONSTANTS } from "@/terminal/constants";
import { cn } from "@/lib/utils";

interface TerminalHeaderProps {
  onOpenPalette?: () => void;
  onExitToLanding?: () => void;
  className?: string;
}

export const TerminalHeader: React.FC<TerminalHeaderProps> = ({
  onOpenPalette,
  onExitToLanding,
  className,
}) => {
  return (
    <header
      className={cn(
        "flex items-center justify-between px-3 sm:px-4 py-2.5 bg-[#0D0D0D] border-b border-[#242424] text-xs font-mono select-none",
        className
      )}
    >
      {/* Left: Window dots + Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#242424]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#242424]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#242424]" />
        </div>
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#C8FF00]" aria-hidden="true" />
          <span className="font-semibold tracking-wider text-[#F2F2F2]">
            ADARSH / TERMINAL
          </span>
          <span className="text-[#666666] hidden md:inline text-[11px]">
            ({TERMINAL_CONSTANTS.WORK_DIR})
          </span>
        </div>
      </div>

      {/* Right: Status, Exit to Landing, and Palette Trigger */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#A3E635] animate-pulse" aria-hidden="true" />
          <span className="text-[11px] font-semibold text-[#A3E635] tracking-widest uppercase">
            ONLINE
          </span>
        </div>

        {onExitToLanding && (
          <button
            type="button"
            onClick={onExitToLanding}
            aria-label="Exit to landing page"
            className="flex items-center gap-1 px-2 py-1 rounded-sm border border-[#242424] bg-[#080808] text-[11px] text-[#A1A1A1] hover:text-[#C8FF00] hover:border-[#C8FF00]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
          >
            <span>⎋ EXIT</span>
          </button>
        )}

        {onOpenPalette && (
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="flex items-center gap-1 px-2 py-1 rounded-sm border border-[#242424] bg-[#080808] text-[11px] text-[#A1A1A1] hover:text-[#C8FF00] hover:border-[#C8FF00]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
          >
            <Command className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">{TERMINAL_CONSTANTS.KEYBOARD_SHORTCUT}</span>
            <span className="sm:hidden">MENU</span>
          </button>
        )}
      </div>
    </header>
  );
};
