import React from "react";
import { SkillCategory, ProjectData } from "@/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface SkillsDataPayload {
  categories?: SkillCategory[];
  query?: string;
  matchedSkills?: { category: string; skill: string }[];
  relatedProjects?: ProjectData[];
}

interface SkillsViewProps {
  data: SkillsDataPayload;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const SkillsView: React.FC<SkillsViewProps> = ({
  data,
  actions,
  onExecute,
  className,
}) => {
  // If search query was passed
  if (data.query && data.matchedSkills) {
    return (
      <div
        className={cn(
          "p-4 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono space-y-3 my-2",
          className
        )}
      >
        <div className="text-xs text-[#A1A1A1]">
          Query: <span className="text-[#C8FF00] font-semibold">{data.query}</span> (
          {data.matchedSkills.length} matches found)
        </div>

        {data.matchedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {data.matchedSkills.map((m, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 text-xs rounded-sm border border-[#242424] bg-[#080808] text-[#F2F2F2]"
              >
                <span className="text-[#666666] mr-1">{m.category}:</span>
                <span className="text-[#C8FF00]">{m.skill}</span>
              </span>
            ))}
          </div>
        ) : (
          <div className="text-xs text-[#FB7185]">
            No direct skills matched &quot;{data.query}&quot;. Type <code className="text-[#C8FF00]">skills</code> to see all categories.
          </div>
        )}

        {data.relatedProjects && data.relatedProjects.length > 0 && (
          <div className="pt-2">
            <div className="text-[11px] text-[#A1A1A1] uppercase tracking-wider mb-1.5">
              Associated Projects Using This Tech:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.relatedProjects.map((p) => (
                <div
                  key={p.id}
                  className="p-2.5 rounded-sm border border-[#242424] bg-[#080808] flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#F2F2F2]">{p.name}</div>
                    <div className="text-[10px] text-[#666666]">{p.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onExecute?.(`project ${p.slug}`)}
                    className="text-[11px] text-[#C8FF00] hover:underline cursor-pointer"
                  >
                    [ INSPECT ]
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <ProjectActions actions={actions} onExecute={onExecute} />
      </div>
    );
  }

  // Default categorized display
  return (
    <div
      className={cn(
        "p-4 sm:p-5 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono space-y-4 my-2",
        className
      )}
    >
      <div className="text-xs text-[#A1A1A1] leading-relaxed">
        Technical skills organized across 7 core software engineering disciplines.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.categories?.map((cat) => (
          <div
            key={cat.name}
            className="p-3 rounded-sm border border-[#242424] bg-[#080808] space-y-2"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#F2F2F2]">
              <span className="text-[#C8FF00]">❯</span>
              <span>{cat.name}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onExecute?.(`skills ${skill.toLowerCase()}`)}
                  className="px-2 py-0.5 text-xs rounded-sm border border-[#242424] bg-[#0D0D0D] text-[#A1A1A1] hover:text-[#C8FF00] hover:border-[#C8FF00]/50 transition-colors cursor-pointer text-left"
                  title={`Find projects using ${skill}`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
