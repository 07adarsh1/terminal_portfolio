import React from "react";
import { Terminal } from "lucide-react";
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
        "w-full flex items-center justify-between px-4 sm:px-8 py-4 font-mono text-xs z-10 border-b border-[#242424]/40 bg-[#080808]/80 backdrop-blur-xs",
        className
      )}
    >
      {/* Left branding mark */}
      <div className="flex items-center gap-2">
        <Terminal className="w-4 h-4 text-[#C8FF00]" aria-hidden="true" />
        <span className="font-bold tracking-widest text-[#F2F2F2]">
          ADARSH<span className="text-[#C8FF00]">/</span>DEV
        </span>
      </div>

      {/* Middle telemetry */}
      <div className="hidden md:flex items-center gap-4 text-[11px] text-[#A1A1A1]">
        <span>SYS.BUILD: 2026.1</span>
        <span className="text-[#242424]">|</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635] animate-pulse" />
          <span className="text-[#A3E635] font-semibold">STATUS: ONLINE</span>
        </span>
      </div>

      {/* Right mini trigger */}
      <button
        type="button"
        onClick={onEnterTerminal}
        className="text-[11px] font-semibold text-[#A1A1A1] hover:text-[#C8FF00] transition-colors cursor-pointer border border-[#242424] hover:border-[#C8FF00]/50 px-2.5 py-1 rounded-sm bg-[#0D0D0D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
      >
        [ OPEN SHELL ]
      </button>
    </header>
  );
};
