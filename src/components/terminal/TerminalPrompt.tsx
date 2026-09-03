import React from "react";
import { TERMINAL_CONSTANTS } from "@/terminal/constants";
import { cn } from "@/lib/utils";

interface TerminalPromptProps {
  className?: string;
}

export const TerminalPrompt: React.FC<TerminalPromptProps> = ({ className }) => {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-1 font-mono text-xs sm:text-sm select-none flex-shrink-0", className)}
    >
      {/* Desktop prompt */}
      <span className="hidden sm:inline text-[#A1A1A1]">
        <span className="text-[#C8FF00] font-semibold">{TERMINAL_CONSTANTS.USER}</span>
        <span className="text-[#666666]">@</span>
        <span className="text-[#F2F2F2]">{TERMINAL_CONSTANTS.HOST}</span>
        <span className="text-[#666666]">:</span>
        <span className="text-[#60A5FA]">~</span>
        <span className="text-[#C8FF00] font-bold ml-0.5">$</span>
      </span>

      {/* Mobile prompt */}
      <span className="sm:hidden text-[#C8FF00] font-bold">
        {TERMINAL_CONSTANTS.MOBILE_PROMPT}
      </span>
    </div>
  );
};
