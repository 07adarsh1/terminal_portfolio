"use client";

import React from "react";
import { CommandResult } from "@/terminal/types";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { AboutView } from "@/components/profile/AboutView";
import { SkillsView } from "@/components/profile/SkillsView";
import { EducationView } from "@/components/profile/EducationView";
import { ExperienceView } from "@/components/profile/ExperienceView";
import { AchievementsView } from "@/components/profile/AchievementsView";
import { CertificationsView } from "@/components/profile/CertificationsView";
import { NeofetchView } from "@/components/system/NeofetchView";
import { ManPageView } from "@/components/system/ManPageView";
import { GitHubView } from "@/components/system/GitHubView";
import { MessageView } from "@/components/system/MessageView";
import { SnakeGame } from "@/components/system/SnakeGame";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { TerminalPrompt } from "./TerminalPrompt";
import { ProjectData, ProfileData, EducationItem, AchievementItem, CertificationItem } from "@/types";
import { CommandDoc } from "@/data/commands";
import { formatDate } from "@/lib/utils";

interface TerminalOutputProps {
  results: CommandResult[];
  onExecute: (cmd: string) => void;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({
  results,
  onExecute,
}) => {
  return (
    <div className="space-y-6">
      {results.map((res) => (
        <div key={res.id} className="space-y-2 font-mono">
          {/* Echo user command */}
          <div className="flex items-center gap-2 text-xs text-[#A1A1A1] border-b border-[#242424]/30 pb-1">
            <TerminalPrompt />
            <span className="text-[#F2F2F2] font-semibold">{res.command}</span>
            <span className="text-[10px] text-[#666666] ml-auto">
              {formatDate(res.timestamp)}
            </span>
          </div>

          {/* Render typed output */}
          <div className="pt-1">
            {renderResult(res, onExecute)}
          </div>
        </div>
      ))}
    </div>
  );
};

function renderResult(
  res: CommandResult,
  onExecute: (cmd: string) => void
): React.ReactNode {
  // Error View
  if (res.isError || res.type === "error") {
    return (
      <div className="p-3 bg-[#0D0D0D] border border-[#FB7185]/30 rounded-sm text-xs font-mono space-y-2">
        <div className="text-[#FB7185] font-bold flex items-center gap-1.5">
          <span>✖</span>
          <span>{res.title || "Error"}</span>
        </div>
        {res.text && <p className="text-[#A1A1A1] leading-relaxed whitespace-pre-wrap">{res.text}</p>}
        {res.actions && <ProjectActions actions={res.actions} onExecute={onExecute} />}
      </div>
    );
  }

  // Project List
  if (res.type === "project-list" && Array.isArray(res.data)) {
    return (
      <ProjectList
        projects={res.data as ProjectData[]}
        onExecute={onExecute}
      />
    );
  }

  // Project Detail Case Study
  if (res.type === "project-detail" && res.data) {
    return (
      <ProjectDetail
        project={res.data as ProjectData}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Skills
  if (res.type === "skills" && res.data) {
    return (
      <SkillsView
        data={res.data as React.ComponentProps<typeof SkillsView>["data"]}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Timeline / Experience
  if (res.type === "timeline" && res.data) {
    return (
      <ExperienceView
        data={res.data as React.ComponentProps<typeof ExperienceView>["data"]}
        text={res.text}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Profile / About
  if (res.command === "about" && res.data) {
    return (
      <AboutView
        profile={res.data as ProfileData}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Education
  if (res.command.startsWith("edu") && res.data) {
    return (
      <EducationView
        education={res.data as EducationItem}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Achievements
  if (res.command.startsWith("ach") && Array.isArray(res.data)) {
    return (
      <AchievementsView
        achievements={res.data as AchievementItem[]}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Certifications
  if (res.command === "certifications" && Array.isArray(res.data)) {
    return (
      <CertificationsView
        certifications={res.data as CertificationItem[]}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // Neofetch
  if (res.command === "neofetch" && res.data) {
    return (
      <NeofetchView
        data={res.data as React.ComponentProps<typeof NeofetchView>["data"]}
      />
    );
  }

  // Man Page
  if (res.command.startsWith("man") && res.data) {
    return (
      <ManPageView
        doc={res.data as CommandDoc}
        actions={res.actions}
        onExecute={onExecute}
      />
    );
  }

  // GitHub
  if (res.command.startsWith("github") || res.command.startsWith("gh")) {
    if (res.data) {
      return (
        <GitHubView
          data={res.data as React.ComponentProps<typeof GitHubView>["data"]}
          actions={res.actions}
          onExecute={onExecute}
        />
      );
    }
  }

  // Direct Message Dispatch
  if (res.command.startsWith("msg") || res.command.startsWith("message")) {
    const textData = (res.data as { text?: string })?.text || "";
    return (
      <MessageView
        initialText={textData}
        onExecute={onExecute}
      />
    );
  }

  // Snake Mini-Game
  if (res.command === "snake") {
    return (
      <SnakeGame
        onExit={() => onExecute("clear")}
      />
    );
  }

  // Command Table (Help)
  if (res.type === "table" && Array.isArray(res.data)) {
    const docs = res.data as CommandDoc[];
    return (
      <div className="p-3 sm:p-4 bg-[#0D0D0D] border border-[#242424] rounded-sm space-y-3">
        <div className="text-xs font-bold text-[#F2F2F2] border-b border-[#242424] pb-2 flex justify-between">
          <span>{res.title || "COMMAND DIRECTORY"}</span>
          <span className="text-[#666666] font-normal">Type &apos;man &lt;cmd&gt;&apos; for manual</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {docs.map((d) => (
            <div
              key={d.name}
              className="p-2 rounded-sm border border-[#242424] bg-[#080808] hover:border-[#383838] transition-colors flex items-start justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onExecute(d.name)}
                    className="font-bold text-[#C8FF00] hover:underline cursor-pointer"
                  >
                    {d.name}
                  </button>
                  {d.aliases.length > 0 && (
                    <span className="text-[10px] text-[#666666]">
                      [{d.aliases.join(", ")}]
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#A1A1A1] mt-0.5">{d.description}</div>
              </div>
              <span className="text-[9px] uppercase px-1 py-0.5 rounded-xs border border-[#242424] text-[#666666] flex-shrink-0">
                {d.category}
              </span>
            </div>
          ))}
        </div>
        {res.actions && <ProjectActions actions={res.actions} onExecute={onExecute} />}
      </div>
    );
  }

  // Generic Text / Link / Section Fallback
  return (
    <div className="p-3 bg-[#0D0D0D] border border-[#242424] rounded-sm text-xs space-y-2">
      {res.title && (
        <div className="font-bold text-[#F2F2F2] border-b border-[#242424] pb-1">
          {res.title}
        </div>
      )}
      {res.text && (
        <pre className="text-[#A1A1A1] whitespace-pre-wrap font-mono leading-relaxed">
          {res.text}
        </pre>
      )}
      {res.actions && <ProjectActions actions={res.actions} onExecute={onExecute} />}
    </div>
  );
}
