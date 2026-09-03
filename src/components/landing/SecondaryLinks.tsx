import React from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { social } from "@/data/social";
import { cn } from "@/lib/utils";

interface SecondaryLinksProps {
  className?: string;
}

export const SecondaryLinks: React.FC<SecondaryLinksProps> = ({ className }) => {
  return (
    <nav
      aria-label="Secondary links"
      className={cn("flex flex-wrap items-center justify-center gap-3 pt-4 font-mono", className)}
    >
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs text-[#A1A1A1] hover:text-[#F2F2F2] border border-[#242424] hover:border-[#383838] bg-[#0D0D0D] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
      >
        <FileText className="w-3.5 h-3.5 text-[#A1A1A1]" />
        <span>RESUME (PDF)</span>
      </a>

      <a
        href={social.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs text-[#A1A1A1] hover:text-[#F2F2F2] border border-[#242424] hover:border-[#383838] bg-[#0D0D0D] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
      >
        <span>GITHUB</span>
        <ArrowUpRight className="w-3 h-3 text-[#666666]" />
      </a>

      <a
        href={social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] sm:min-h-[32px] text-xs text-[#A1A1A1] hover:text-[#F2F2F2] border border-[#242424] hover:border-[#383838] bg-[#0D0D0D] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
      >
        <span>LINKEDIN</span>
        <ArrowUpRight className="w-3 h-3 text-[#666666]" />
      </a>
    </nav>
  );
};
