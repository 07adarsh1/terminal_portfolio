import React from "react";
import { ProjectData } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

interface ProjectListProps {
  projects: ProjectData[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  onExecute,
  className,
}) => {
  return (
    <div className={cn("space-y-4 my-2", className)}>
      <div className="text-xs text-[#A1A1A1] font-mono">
        Showing {projects.length} featured engineering case studies. Type <code className="text-[#C8FF00]">project &lt;name&gt;</code> to inspect details.
      </div>
      <div className="grid grid-cols-1 gap-4">
        {projects.map((proj) => (
          <ProjectCard
            key={proj.id}
            project={proj}
            onExecute={onExecute}
          />
        ))}
      </div>
    </div>
  );
};
