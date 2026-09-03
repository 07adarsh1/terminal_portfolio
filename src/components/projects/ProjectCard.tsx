import React from "react";
import { ProjectData } from "@/types";
import { ProjectStack } from "./ProjectStack";
import { ProjectActions } from "./ProjectActions";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectData;
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onExecute,
  className,
}) => {
  const actions = [
    {
      label: `[ INSPECT CASE STUDY ]`,
      command: `project ${project.slug}`,
    },
    ...(project.live
      ? [{ label: `[ LIVE ↗ ]`, url: project.live, isExternal: true }]
      : []),
    ...(project.source
      ? [{ label: `[ SOURCE ↗ ]`, url: project.source, isExternal: true }]
      : []),
  ];

  return (
    <article
      className={cn(
        "p-4 rounded-sm border border-[#242424] bg-[#0D0D0D] hover:border-[#383838] transition-colors duration-200 font-mono space-y-3",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#242424]/60 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-[#C8FF00] font-bold">#</span>
          <h3 className="text-base font-bold text-[#F2F2F2]">{project.name}</h3>
          <span className="text-xs text-[#666666]">({project.slug})</span>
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

      <p className="text-xs text-[#C8FF00] font-medium tracking-wide">{project.subtitle}</p>
      <p className="text-xs text-[#A1A1A1] leading-relaxed">{project.description}</p>

      {/* Metrics snippet */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-1">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="bg-[#080808] border border-[#242424] p-2 rounded-sm">
              <div className="text-[10px] text-[#666666] uppercase">{m.label}</div>
              <div className="text-xs font-semibold text-[#F2F2F2] mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>
      )}

      <div>
        <div className="text-[11px] text-[#666666] mb-1.5 uppercase tracking-wider">Stack:</div>
        <ProjectStack stack={project.stack} />
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </article>
  );
};
