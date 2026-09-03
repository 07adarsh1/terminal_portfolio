import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className,
}) => {
  return (
    <div className={cn("mb-3", className)}>
      <div className="flex items-center gap-2">
        <span className="text-[#C8FF00] font-mono text-sm">❯</span>
        <h2 className="text-sm font-semibold tracking-wider text-[#F2F2F2] uppercase font-mono">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-xs text-[#A1A1A1] mt-0.5 ml-4 font-mono">{subtitle}</p>
      )}
    </div>
  );
};
