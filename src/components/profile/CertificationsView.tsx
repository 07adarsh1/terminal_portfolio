import React from "react";
import { CertificationItem } from "@/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface CertificationsViewProps {
  certifications: CertificationItem[];
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const CertificationsView: React.FC<CertificationsViewProps> = ({
  certifications,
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {certifications.map((cert, idx) => (
          <div
            key={idx}
            className="p-3 bg-[#080808] border border-[#242424] rounded-sm space-y-1"
          >
            <div className="text-xs font-bold text-[#F2F2F2]">{cert.title}</div>
            <div className="text-[11px] text-[#C8FF00] font-medium">{cert.issuer}</div>
            {cert.year && <div className="text-[10px] text-[#666666]">{cert.year}</div>}
          </div>
        ))}
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
