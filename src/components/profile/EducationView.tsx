import React from "react";
import { EducationItem } from "@/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface EducationViewProps {
  education: EducationItem;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const EducationView: React.FC<EducationViewProps> = ({
  education,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#242424] pb-3">
        <div>
          <h3 className="text-base font-bold text-[#F2F2F2]">{education.degree}</h3>
          <p className="text-xs text-[#A1A1A1] mt-0.5">{education.institution}</p>
        </div>
        <div className="text-left sm:text-right">
          <div className="text-sm font-bold text-[#C8FF00]">CGPA {education.cgpa}</div>
          <div className="text-xs text-[#666666]">{education.period}</div>
        </div>
      </div>

      {education.details && (
        <ul className="space-y-1.5 text-xs text-[#A1A1A1]">
          {education.details.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#C8FF00]">›</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      )}

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
