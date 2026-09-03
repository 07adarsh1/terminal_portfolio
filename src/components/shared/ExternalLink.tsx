import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  showIcon?: boolean;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  children,
  className,
  showIcon = true,
  ...props
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1 text-[#C8FF00] hover:underline underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />}
    </a>
  );
};
