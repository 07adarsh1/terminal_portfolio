import React from "react";
import { GitHubProfile, GitHubRepo } from "@/services/github/types";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalAction } from "@/terminal/types";
import { GitFork, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface GitHubPayload {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  source: "live" | "cache" | "fallback";
  searchQuery?: string;
}

interface GitHubViewProps {
  data: GitHubPayload;
  actions?: TerminalAction[];
  onExecute?: (cmd: string) => void;
  className?: string;
}

export const GitHubView: React.FC<GitHubViewProps> = ({
  data,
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
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242424] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#F2F2F2]">{data.profile.name}</h3>
            <span className="text-xs text-[#A1A1A1]">(@{data.profile.username})</span>
          </div>
          <p className="text-xs text-[#C8FF00] mt-0.5">{data.profile.bio}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2 py-0.5 rounded-sm border border-[#242424] bg-[#080808] text-[#A1A1A1]">
            Source: <strong className="text-[#F2F2F2] uppercase">{data.source}</strong>
          </span>
        </div>
      </div>

      {data.searchQuery && (
        <div className="text-xs text-[#A1A1A1]">
          Filtering repositories by: <span className="text-[#C8FF00]">&quot;{data.searchQuery}&quot;</span>
        </div>
      )}

      {/* Repositories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {data.repos.map((repo) => (
          <div
            key={repo.name}
            className="p-3 bg-[#080808] border border-[#242424] rounded-sm space-y-2 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#F2F2F2] hover:text-[#C8FF00] hover:underline"
                >
                  {repo.name}
                </a>
                <span className="text-[10px] text-[#A1A1A1] border border-[#242424] px-1.5 py-0.2 rounded-xs">
                  {repo.language}
                </span>
              </div>
              <p className="text-xs text-[#A1A1A1] mt-1 leading-relaxed line-clamp-2">
                {repo.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#242424]/40 text-[11px] text-[#666666]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-[#FACC15]" /> {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="w-3 h-3 text-[#A1A1A1]" /> {repo.forks}
                </span>
              </div>
              <span>{repo.updatedAt}</span>
            </div>
          </div>
        ))}
      </div>

      <ProjectActions actions={actions} onExecute={onExecute} />
    </div>
  );
};
