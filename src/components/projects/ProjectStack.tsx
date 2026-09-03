import React from "react";
import { cn } from "@/lib/utils";

interface ProjectStackProps {
  stack: string[];
  className?: string;
}

export const ProjectStack: React.FC<ProjectStackProps> = ({ stack, className }) => {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {stack.map((tech) => (
        <span
          key={tech}
          className="px-2 py-0.5 text-xs font-mono rounded-sm border border-[#242424] bg-[#080808] text-[#A1A1A1]"
        >
          {tech}
        </span>
      ))}
    </div>
  );
};
