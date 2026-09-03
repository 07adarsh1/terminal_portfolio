import React from "react";
import { cn } from "@/lib/utils";

interface LandingHeaderProps {
  onEnterTerminal: () => void;
  className?: string;
}

export const LandingHeader: React.FC<LandingHeaderProps> = ({
  onEnterTerminal,
  className,
}) => {
  return (
    <header
      className={cn(
        "w-full flex items-center justify-between px-4 sm:px-8 py-3.5 font-mono text-xs z-10 border-b border-[#242424]/40 bg-[#080808]/80 backdrop-blur-xs select-none",
        className
      )}
    >
      {/* Left branding mark: >_ ADARSH / TERMINAL */}
      <div className="flex items-center gap-2">
        <span className="text-[#C8FF00] font-mono font-bold select-none">&gt;_</span>
        <span className="font-bold tracking-wider text-[#F2F2F2]">
          ADARSH / TERMINAL
        </span>
      </div>

      {/* Middle telemetry */}
      <div className="hidden md:flex items-center gap-4 text-[11px] text-[#A1A1A1]">
        <span>SYS.BUILD: 2026.1</span>
        <span className="text-[#242424]">|</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635] animate-pulse" />
          <span className="text-[#A3E635] font-semibold tracking-wider">STATUS: ONLINE</span>
        </span>
      </div>

      {/* Right trigger [ OPEN SHELL ] */}
      <button
        type="button"
        onClick={onEnterTerminal}
        aria-label="Open terminal shell"
        className="text-[11px] font-semibold text-[#A1A1A1] hover:text-[#C8FF00] transition-colors cursor-pointer border border-[#242424] hover:border-[#C8FF00]/50 px-3 py-1.5 rounded-sm bg-[#0D0D0D] active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
      >
        [ OPEN SHELL ]
      </button>
    </header>
  );
};
