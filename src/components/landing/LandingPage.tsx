"use client";

import React, { useEffect } from "react";
import { LandingHeader } from "./LandingHeader";
import { HeroIdentity } from "./HeroIdentity";
import { PrimaryCTA } from "./PrimaryCTA";
import { SecondaryLinks } from "./SecondaryLinks";
import { TechnicalDecorations } from "./TechnicalDecorations";
import { cn } from "@/lib/utils";

interface LandingPageProps {
  onEnterTerminal: () => void;
  className?: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterTerminal,
  className,
}) => {
  // Listen for Enter key to immediately launch terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey && !e.metaKey && !e.ctrlKey) {
        // Only if user isn't focused on another button or link
        const activeEl = document.activeElement;
        if (activeEl?.tagName !== "BUTTON" && activeEl?.tagName !== "A") {
          e.preventDefault();
          onEnterTerminal();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onEnterTerminal]);

  return (
    <div
      className={cn(
        "relative min-h-[100dvh] w-full bg-[#080808] text-[#F2F2F2] flex flex-col justify-between overflow-x-hidden select-none",
        className
      )}
    >
      {/* Background Grid & Markings */}
      <TechnicalDecorations />

      {/* Top Header */}
      <LandingHeader onEnterTerminal={onEnterTerminal} />

      {/* Main Hero Container */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-12 sm:py-16">
        <div className="w-full max-w-3xl flex flex-col items-center space-y-6">
          <HeroIdentity />
          <PrimaryCTA onEnter={onEnterTerminal} />
          <SecondaryLinks />
        </div>
      </main>

      {/* Bottom Telemetry Bar */}
      <footer
        aria-label="Landing page status telemetry"
        className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-3 border-t border-[#242424]/40 font-mono text-[11px] text-[#666666] bg-[#080808]/80 backdrop-blur-xs gap-1"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00]" aria-hidden="true" />
            <span className="text-[#A1A1A1]">SYSTEM READY</span>
          </span>
          <span>&bull;</span>
          <span>SRM INSTITUTE OF SCIENCE AND TECHNOLOGY</span>
        </div>

        <div className="flex items-center gap-3 text-[#A1A1A1]">
          <span>MODE: TERMINAL-FIRST</span>
          <span>&bull;</span>
          <span className="text-[#C8FF00] font-semibold">PRESS ENTER</span>
        </div>
      </footer>
    </div>
  );
};
