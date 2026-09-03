import React from "react";
import { ProjectData } from "@/types";
import { ProjectStack } from "./ProjectStack";
import { ProjectMetrics } from "./ProjectMetrics";
import { ProjectActions } from "./ProjectActions";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Divider } from "@/components/shared/Divider";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface ProjectDetailProps {
  project: ProjectData;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  actions,
  onExecute,
  className,
}) => {
  return (
    <article
      className={cn(
        "p-4 sm:p-6 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono space-y-4 my-2",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242424] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[#C8FF00] font-bold text-lg">#</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#F2F2F2]">
              {project.name}
            </h2>
            <span className="text-xs text-[#666666]">({project.slug})</span>
          </div>
          <div className="text-xs sm:text-sm text-[#C8FF00] font-medium mt-1">
            {project.subtitle}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#A1A1A1]">{project.date}</span>
          {project.live ? (
            <StatusBadge status="live" />
          ) : (
            <StatusBadge status="verified" />
          )}
        </div>
      </div>

      {/* Metrics Row */}
      {project.metrics && <ProjectMetrics metrics={project.metrics} />}

      {/* Overview & Core Problem */}
      {project.overview && (
        <div className="space-y-1.5">
          <div className="text-[11px] text-[#A1A1A1] uppercase tracking-wider">
            System Overview & Architecture:
          </div>
          <p className="text-xs sm:text-sm text-[#F2F2F2] leading-relaxed">
            {project.overview}
          </p>
        </div>
      )}

      {/* Capabilities */}
      {project.capabilities && project.capabilities.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[11px] text-[#A1A1A1] uppercase tracking-wider">
            Key Capabilities & Features:
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#A1A1A1]">
            {project.capabilities.map((cap, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#C8FF00] select-none">›</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Security Features if applicable */}
      {project.security && project.security.length > 0 && (
        <div className="space-y-1.5 p-3 rounded-sm bg-[#080808] border border-[#242424]">
          <div className="text-[11px] text-[#FACC15] uppercase tracking-wider flex items-center gap-1.5 font-semibold">
            <span>🛡 Security & Hardening:</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#A1A1A1] mt-1">
            {project.security.map((sec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#FACC15] select-none">✓</span>
                <span>{sec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Testing & Verification if applicable */}
      {project.testing && (
        <div className="text-xs text-[#A1A1A1] bg-[#080808] p-2.5 rounded-sm border border-[#242424]">
          <span className="text-[#A3E635] font-semibold">TESTING: </span>
          {project.testing}
        </div>
      )}

      {/* Tech Stack */}
      <div className="space-y-1.5 pt-1">
        <div className="text-[11px] text-[#A1A1A1] uppercase tracking-wider">
          Technology Stack:
        </div>
        <ProjectStack stack={project.stack} />
      </div>

      <Divider />

      {/* Actions */}
      <ProjectActions actions={actions} onExecute={onExecute} />
    </article>
  );
};
