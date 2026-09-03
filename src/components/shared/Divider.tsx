import React from "react";
import { cn } from "@/lib/utils";

interface DividerProps {
  char?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({ char = "─", className }) => {
  return (
    <div
      aria-hidden="true"
      className={cn("text-[#242424] select-none overflow-hidden my-3 tracking-widest text-xs", className)}
    >
      {char.repeat(80)}
    </div>
  );
};
