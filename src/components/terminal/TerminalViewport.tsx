"use client";

import React, { useRef, useEffect } from "react";
import { CommandResult } from "@/terminal/types";
import { TerminalOutput } from "./TerminalOutput";
import { cn } from "@/lib/utils";

interface TerminalViewportProps {
  results: CommandResult[];
  onExecute: (command: string) => void;
  className?: string;
}

export const TerminalViewport: React.FC<TerminalViewportProps> = ({
  results,
  onExecute,
  className,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [results]);

  return (
    <div
      ref={scrollRef}
      role="log"
      aria-live="polite"
      aria-label="Terminal session output history"
      className={cn(
        "flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-4 font-mono text-xs sm:text-sm",
        className
      )}
    >
      {/* Initial welcome banner */}
      <div className="space-y-1.5 border-b border-[#242424]/40 pb-4 text-xs text-[#A1A1A1]">
        <div className="text-[#C8FF00] font-bold tracking-wider">
          ADARSH / TERMINAL [Version 1.0.0]
        </div>
        <div>(c) 2026 Adarsh Singh. All rights reserved.</div>
        <div className="pt-2 text-[#F2F2F2]">
          SYSTEM ONLINE. Type <button type="button" onClick={() => onExecute("help")} className="text-[#C8FF00] underline font-bold cursor-pointer">help</button> to explore or use the quick buttons above.
        </div>
      </div>

      {/* Rendered Command Results */}
      <TerminalOutput results={results} onExecute={onExecute} />
    </div>
  );
};
