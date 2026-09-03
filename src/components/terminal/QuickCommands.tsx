import React from "react";
import { cn } from "@/lib/utils";

interface QuickCommandsProps {
  onExecute: (command: string) => void;
  className?: string;
}

const QUICK_ACTIONS = [
  { label: "ABOUT", command: "about" },
  { label: "PROJECTS", command: "projects" },
  { label: "SKILLS", command: "skills" },
  { label: "RESUME", command: "resume" },
  { label: "CONTACT", command: "contact" },
];

export const QuickCommands: React.FC<QuickCommandsProps> = ({
  onExecute,
  className,
}) => {
  return (
    <nav
      aria-label="Quick navigation commands"
      className={cn(
        "flex flex-wrap items-center gap-1.5 px-3 sm:px-4 py-2 bg-[#0D0D0D] border-b border-[#242424] font-mono select-none",
        className
      )}
    >
      <span className="text-[11px] text-[#666666] hidden sm:inline mr-1">
        QUICK:
      </span>
      {QUICK_ACTIONS.map((item) => (
        <button
          key={item.command}
          type="button"
          onClick={() => onExecute(item.command)}
          className="px-2.5 py-1 min-h-[36px] sm:min-h-[26px] text-xs font-medium rounded-sm border border-[#242424] bg-[#080808] text-[#A1A1A1] hover:text-[#C8FF00] hover:border-[#C8FF00]/60 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
        >
          [ {item.label} ]
        </button>
      ))}
    </nav>
  );
};
