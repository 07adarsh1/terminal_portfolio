import React from "react";
import { ProfileData } from "@/types";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface AboutViewProps {
  profile: ProfileData;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const AboutView: React.FC<AboutViewProps> = ({
  profile,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242424] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[#F2F2F2]">
              {profile.name}
            </h2>
            <span className="text-xs text-[#A1A1A1]">(@{profile.username})</span>
          </div>
          <p className="text-xs text-[#C8FF00] font-medium mt-0.5">
            {profile.positioning}
          </p>
        </div>
        <StatusBadge status="online" />
      </div>

      <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed">
        {profile.summary}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="bg-[#080808] p-3 rounded-sm border border-[#242424]">
          <div className="text-[11px] text-[#666666] uppercase">Degree & University</div>
          <div className="text-xs font-semibold text-[#F2F2F2] mt-1">
            {profile.degree}
          </div>
          <div className="text-xs text-[#A1A1A1] mt-0.5">{profile.institution}</div>
        </div>

        <div className="bg-[#080808] p-3 rounded-sm border border-[#242424]">
          <div className="text-[11px] text-[#666666] uppercase">Academic Performance & Year</div>
          <div className="text-xs font-semibold text-[#C8FF00] mt-1">
            CGPA {profile.cgpa}
          </div>
          <div className="text-xs text-[#A1A1A1] mt-0.5">{profile.period}</div>
        </div>
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
