import React from "react";
import { cn } from "@/lib/utils";

interface MetricProps {
  label: string;
  value: string;
  className?: string;
}

export const Metric: React.FC<MetricProps> = ({ label, value, className }) => {
  return (
    <div
      className={cn(
        "p-2.5 rounded-sm bg-[#0D0D0D] border border-[#242424] font-mono",
        className
      )}
    >
      <div className="text-[11px] text-[#A1A1A1] uppercase tracking-wider">{label}</div>
      <div className="text-base font-semibold text-[#F2F2F2] mt-0.5">{value}</div>
    </div>
  );
};
