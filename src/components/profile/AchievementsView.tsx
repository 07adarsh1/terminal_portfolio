import React from "react";
import { AchievementItem } from "@/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface AchievementsViewProps {
  achievements: AchievementItem[];
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  achievements,
  actions,
  onExecute,
  className,
}) => {
  return (
    <div
      className={cn(
        "p-4 sm:p-5 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono space-y-4 my-2",
        className
      )}
    >
      <div className="space-y-3">
        {achievements.map((ach, idx) => (
          <div
            key={idx}
            className="p-3 bg-[#080808] border border-[#242424] rounded-sm space-y-1"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="text-xs sm:text-sm font-bold text-[#F2F2F2]">
                {ach.title}
              </div>
              {ach.year && <span className="text-[11px] text-[#666666]">{ach.year}</span>}
            </div>
            {ach.organization && (
              <div className="text-[11px] text-[#C8FF00] font-medium">
                {ach.organization}
              </div>
            )}
            <p className="text-xs text-[#A1A1A1] leading-relaxed pt-0.5">
              {ach.description}
            </p>
          </div>
        ))}
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
