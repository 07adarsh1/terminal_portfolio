import React from "react";
import { Terminal, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrimaryCTAProps {
  onEnter: () => void;
  className?: string;
}

export const PrimaryCTA: React.FC<PrimaryCTAProps> = ({ onEnter, className }) => {
  return (
    <div className={cn("flex flex-col items-center gap-3 pt-4", className)}>
      <button
        type="button"
        onClick={onEnter}
        aria-label="Enter interactive terminal portfolio"
        className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 rounded-sm bg-[#0D0D0D] border-2 border-[#C8FF00] text-[#F2F2F2] font-mono text-sm sm:text-base font-bold tracking-wider hover:bg-[#C8FF00] hover:text-[#080808] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-[0_0_20px_rgba(200,255,0,0.15)] hover:shadow-[0_0_25px_rgba(200,255,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
      >
        <Terminal className="w-4 h-4 text-[#C8FF00] group-hover:text-[#080808] transition-colors" />
        <span>ENTER TERMINAL</span>
        <ArrowRight className="w-4 h-4 text-[#C8FF00] group-hover:text-[#080808] group-hover:translate-x-1 transition-all" />
      </button>

      <div className="text-[11px] text-[#666666] font-mono flex items-center gap-2">
        <span>PRESS</span>
        <kbd className="px-1.5 py-0.5 rounded-xs bg-[#121212] border border-[#242424] text-[#A1A1A1] text-[10px]">
          ENTER
        </kbd>
        <span>OR CLICK TO LAUNCH SHELL</span>
      </div>
    </div>
  );
};
