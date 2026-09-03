import React from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface HeroIdentityProps {
  className?: string;
}

export const HeroIdentity: React.FC<HeroIdentityProps> = ({ className }) => {
  return (
    <div className={cn("text-center font-mono space-y-3.5 max-w-2xl mx-auto px-4 select-none", className)}>
      {/* Category / Sub-label */}
      <div className="flex items-center justify-center gap-2 text-xs sm:text-[13px] tracking-widest text-[#A1A1A1] uppercase">
        <span className="text-[#C8FF00] font-bold">❯</span>
        <span className="font-medium">SOFTWARE ENGINEER &amp; PRODUCT BUILDER</span>
      </div>

      {/* Main Wordmark with Terminal Underscore Accent */}
      <div className="py-1">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-[#F2F2F2] font-mono">
          ADARSH<span className="text-[#C8FF00] inline-block ml-0.5 animate-pulse">_</span>
        </h1>
        <div className="text-xs sm:text-sm font-semibold tracking-widest text-[#C8FF00] uppercase mt-2.5">
          WEB &bull; AI &bull; BACKEND
        </div>
      </div>

      {/* Supporting Editorial Statement */}
      <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed max-w-md mx-auto font-sans font-normal">
        I build intelligent, scalable web products with a focus on clean
        engineering and thoughtful experiences.
      </p>

      {/* System Metadata Row: Education & CGPA */}
      <div className="pt-2">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-3.5 py-1.5 rounded-sm border border-[#242424] bg-[#0D0D0D] text-[10px] sm:text-[11px] text-[#A1A1A1] tracking-wider uppercase">
          <span>B.TECH COMPUTER SCIENCE ENGINEERING</span>
          <span className="text-[#383838] hidden sm:inline">&bull;</span>
          <span className="text-[#C8FF00] font-semibold">CGPA {profile.cgpa}</span>
        </div>
      </div>
    </div>
  );
};
