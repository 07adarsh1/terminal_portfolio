import React from "react";
import { Metric } from "@/components/shared/Metric";
import { cn } from "@/lib/utils";

interface ProjectMetricsProps {
  metrics: { label: string; value: string }[];
  className?: string;
}

export const ProjectMetrics: React.FC<ProjectMetricsProps> = ({ metrics, className }) => {
  if (!metrics || metrics.length === 0) return null;

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-3", className)}>
      {metrics.map((m, idx) => (
        <Metric key={idx} label={m.label} value={m.value} />
      ))}
    </div>
  );
};
