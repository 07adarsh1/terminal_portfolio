import React from "react";
import { CommandDoc } from "@/data/commands";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { cn } from "@/lib/utils";

interface ManPageViewProps {
  doc: CommandDoc;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const ManPageView: React.FC<ManPageViewProps> = ({
  doc,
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
      <div className="flex items-center justify-between border-b border-[#242424] pb-2 text-xs text-[#A1A1A1]">
        <span>MANUAL(1)</span>
        <span className="font-bold text-[#F2F2F2]">{doc.name.toUpperCase()}(1)</span>
        <span>MANUAL(1)</span>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <div className="text-[#C8FF00] font-bold tracking-wider">NAME</div>
          <div className="ml-4 text-[#F2F2F2] mt-0.5">
            {doc.name} — {doc.description}
          </div>
        </div>

        <div>
          <div className="text-[#C8FF00] font-bold tracking-wider">SYNOPSIS</div>
          <div className="ml-4 text-[#A1A1A1] mt-0.5">
            <code className="text-[#F2F2F2]">{doc.usage}</code>
          </div>
        </div>

        <div>
          <div className="text-[#C8FF00] font-bold tracking-wider">CATEGORY</div>
          <div className="ml-4 text-[#A1A1A1] mt-0.5 uppercase">{doc.category}</div>
        </div>

        {doc.aliases.length > 0 && (
          <div>
            <div className="text-[#C8FF00] font-bold tracking-wider">ALIASES</div>
            <div className="ml-4 text-[#A1A1A1] mt-0.5">
              {doc.aliases.map((a) => (
                <code key={a} className="mr-2 px-1 py-0.5 bg-[#080808] border border-[#242424]">
                  {a}
                </code>
              ))}
            </div>
          </div>
        )}

        {doc.examples && doc.examples.length > 0 && (
          <div>
            <div className="text-[#C8FF00] font-bold tracking-wider">EXAMPLES</div>
            <div className="ml-4 space-y-1 mt-0.5">
              {doc.examples.map((ex, i) => (
                <div key={i} className="text-[#A1A1A1]">
                  $ <code className="text-[#F2F2F2]">{ex}</code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
