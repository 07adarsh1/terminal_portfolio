import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface ProjectActionsProps {
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ProjectActions: React.FC<ProjectActionsProps> = ({
  actions,
  onExecute,
  className,
}) => {
  if (!actions || actions.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2 pt-2 items-center", className)}>
      {actions.map((act, i) => {
        if (act.url) {
          if (act.isExternal) {
            return (
              <a
                key={i}
                href={act.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs font-mono font-medium rounded-sm border border-[#242424] bg-[#0D0D0D] text-[#F2F2F2] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
              >
                <span>{act.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#A1A1A1]" />
              </a>
            );
          }
          return (
            <Link
              key={i}
              href={act.url}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs font-mono font-medium rounded-sm border border-[#242424] bg-[#0D0D0D] text-[#F2F2F2] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
            >
              <span>{act.label}</span>
            </Link>
          );
        }

        if (act.command) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onExecute?.(act.command!)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs font-mono font-medium rounded-sm border border-[#242424] bg-[#0D0D0D] text-[#F2F2F2] hover:border-[#C8FF00] hover:text-[#C8FF00] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
            >
              <span>{act.label}</span>
            </button>
          );
        }

        return null;
      })}
    </div>
  );
};
