import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrimaryCTAProps {
  onEnter: () => void;
  className?: string;
}

export const PrimaryCTA: React.FC<PrimaryCTAProps> = ({ onEnter, className }) => {
  return (
    <div className={cn("flex flex-col items-center gap-2.5 pt-2 select-none", className)}>
      <button
        type="button"
        onClick={onEnter}
        aria-label="Enter interactive terminal portfolio"
        className="group relative inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-sm bg-[#0D0D0D] border border-[#C8FF00] text-[#F2F2F2] font-mono text-sm sm:text-base font-bold tracking-wider hover:bg-[#141414] hover:text-[#C8FF00] hover:border-[#C8FF00] hover:-translate-y-0.5 hover:translate-x-0.5 active:scale-[0.98] active:translate-y-0 active:translate-x-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
      >
        <span className="text-[#C8FF00] font-bold">&gt;_</span>
        <span>ENTER TERMINAL</span>
        <ArrowRight className="w-4 h-4 text-[#C8FF00] group-hover:translate-x-1 transition-transform duration-150" />
      </button>

      <div className="text-[11px] text-[#666666] font-mono flex items-center gap-1.5 pt-0.5">
        <span>PRESS</span>
        <kbd className="px-1.5 py-0.5 rounded-xs bg-[#121212] border border-[#242424] text-[#A1A1A1] text-[10px] font-mono">
          ENTER
        </kbd>
        <span>OR CLICK TO LAUNCH SHELL</span>
      </div>
    </div>
  );
};
