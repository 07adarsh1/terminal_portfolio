import React from "react";
import { ExperienceItem } from "@/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface ExperiencePayload {
  items: ExperienceItem[];
  emptyNotice?: string;
}

interface ExperienceViewProps {
  data: ExperiencePayload;
  text?: string;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ExperienceView: React.FC<ExperienceViewProps> = ({
  data,
  text,
  actions,
  onExecute,
  className,
}) => {
  const hasItems = data.items && data.items.length > 0;

  return (
    <div
      className={cn(
        "p-4 sm:p-5 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono space-y-4 my-2",
        className
      )}
    >
      {!hasItems ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
            <span>ℹ STATUS:</span>
            <span>{data.emptyNotice || "No formal professional experience listed."}</span>
          </div>
          <p className="text-xs text-[#A1A1A1] leading-relaxed">
            {text ||
              "Currently focused on undergraduate computer science studies at SRM Institute of Science and Technology (CGPA 9.6/10) alongside deep production project builds, hackathons, and competitive programming."}
          </p>
          <div className="p-3 bg-[#080808] border border-[#242424] rounded-sm text-xs text-[#666666]">
            Tip: Explore featured engineering case studies using <code className="text-[#C8FF00]">projects</code> to see real implementation work.
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {data.items.map((exp, idx) => (
            <div key={idx} className="border-b border-[#242424] pb-3 last:border-b-0">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold text-[#F2F2F2]">{exp.role}</h4>
                  <p className="text-xs text-[#C8FF00]">{exp.company}</p>
                </div>
                <span className="text-xs text-[#A1A1A1]">{exp.period}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#A1A1A1]">
                {exp.description.map((d, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#C8FF00]">›</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
