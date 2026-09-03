import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "online" | "live" | "offline" | "beta" | "verified";
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const configs = {
    online: {
      color: "text-[#A3E635] border-[#A3E635]/30 bg-[#A3E635]/10",
      dot: "bg-[#A3E635]",
      label: "ONLINE",
    },
    live: {
      color: "text-[#C8FF00] border-[#C8FF00]/30 bg-[#C8FF00]/10",
      dot: "bg-[#C8FF00]",
      label: "LIVE",
    },
    verified: {
      color: "text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10",
      dot: "bg-[#60A5FA]",
      label: "VERIFIED",
    },
    beta: {
      color: "text-[#FACC15] border-[#FACC15]/30 bg-[#FACC15]/10",
      dot: "bg-[#FACC15]",
      label: "BETA",
    },
    offline: {
      color: "text-[#666666] border-[#666666]/30 bg-[#666666]/10",
      dot: "bg-[#666666]",
      label: "OFFLINE",
    },
  };

  const config = configs[status] || configs.online;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono border rounded-sm tracking-wider uppercase",
        config.color,
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", config.dot)} />
      <span>{config.label}</span>
    </span>
  );
};
