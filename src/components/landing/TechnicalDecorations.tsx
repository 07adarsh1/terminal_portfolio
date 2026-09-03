import React from "react";
import { cn } from "@/lib/utils";

interface TechnicalDecorationsProps {
  className?: string;
}

export const TechnicalDecorations: React.FC<TechnicalDecorationsProps> = ({ className }) => {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none absolute inset-0 z-0", className)}
    >
      {/* Corner crosshair markers */}
      <span className="absolute top-4 left-4 text-xs font-mono text-[#242424]">+</span>
      <span className="absolute top-4 right-4 text-xs font-mono text-[#242424]">+</span>
      <span className="absolute bottom-4 left-4 text-xs font-mono text-[#242424]">+</span>
      <span className="absolute bottom-4 right-4 text-xs font-mono text-[#242424]">+</span>

      {/* Subtle coordinate labels */}
      <div className="absolute top-4 left-10 text-[10px] font-mono text-[#666666]/60 hidden sm:block">
        SYS.LOC: 12.8231° N, 80.0442° E // SRM IST
      </div>
      <div className="absolute top-4 right-10 text-[10px] font-mono text-[#666666]/60 hidden sm:block">
        INITIALIZING INTERACTIVE ENVIRONMENT
      </div>

      <div className="absolute bottom-4 left-10 text-[10px] font-mono text-[#666666]/60 hidden sm:block">
        ARCH: CLIENT-SIDE SIMULATED SHELL
      </div>
      <div className="absolute bottom-4 right-10 text-[10px] font-mono text-[#666666]/60 hidden sm:block">
        SEC.LEVEL: 0 (SANDBOXED)
      </div>

      {/* Subtle fine background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#121212_1px,transparent_1px),linear-gradient(to_bottom,#121212_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
    </div>
  );
};
