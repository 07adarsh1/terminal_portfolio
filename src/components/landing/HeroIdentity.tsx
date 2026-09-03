import React from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface HeroIdentityProps {
  className?: string;
}

export const HeroIdentity: React.FC<HeroIdentityProps> = ({ className }) => {
  return (
    <div className={cn("text-center font-mono space-y-4 max-w-2xl mx-auto px-4", className)}>
      {/* Sub-label */}
      <div className="flex items-center justify-center gap-2 text-xs tracking-widest text-[#A1A1A1] uppercase">
        <span className="text-[#C8FF00]">❯</span>
        <span>SOFTWARE ENGINEER &amp; PRODUCT BUILDER</span>
      </div>

      {/* Main Distinctive Wordmark */}
      <div className="relative py-1">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter text-[#F2F2F2] font-mono select-none">
          ADARSH<span className="text-[#C8FF00]">.</span>
        </h1>
        <div className="text-xs sm:text-sm font-semibold tracking-widest text-[#C8FF00] uppercase mt-2">
          WEB &bull; AI &bull; BACKEND
        </div>
      </div>

      {/* Supporting Editorial Statement */}
      <p className="text-xs sm:text-sm text-[#A1A1A1] leading-relaxed max-w-lg mx-auto font-sans font-normal pt-1">
        I build intelligent, scalable web products with a focus on clean
        engineering and thoughtful experiences.
      </p>

      {/* Academic Credential Tag */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#242424] bg-[#0D0D0D] text-[11px] text-[#A1A1A1]">
        <span>{profile.degree}</span>
        <span className="text-[#242424]">&bull;</span>
        <span className="text-[#C8FF00] font-semibold">CGPA {profile.cgpa}</span>
      </div>
    </div>
  );
};
