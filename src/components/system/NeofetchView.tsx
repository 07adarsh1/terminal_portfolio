import React from "react";
import { cn } from "@/lib/utils";

interface NeofetchData {
  os: string;
  host: string;
  kernel: string;
  uptime: string;
  packages: string;
  shell: string;
  terminal: string;
  cpu: string;
  memory: string;
  user: string;
}

interface NeofetchViewProps {
  data: NeofetchData;
  className?: string;
}

export const NeofetchView: React.FC<NeofetchViewProps> = ({ data, className }) => {
  const asciiLogo = `
   ▄████████  ████████▄     
  ███    ███  ███   ▀███    
  ███    ███  ███    ███    
  ███    ███  ███    ███    
▀███████████  ███    ███    
  ███    ███  ███    ███    
  ███    ███  ███   ▄███    
  ███    █▀   ████████▀     
`;

  return (
    <div
      className={cn(
        "p-4 sm:p-5 rounded-sm border border-[#242424] bg-[#0D0D0D] font-mono my-2 flex flex-col md:flex-row gap-6 items-start",
        className
      )}
    >
      <pre
        aria-hidden="true"
        className="text-[#C8FF00] font-mono text-[11px] leading-tight select-none flex-shrink-0 hidden sm:block"
      >
        {asciiLogo}
      </pre>

      <div className="space-y-1.5 text-xs flex-grow w-full">
        <div className="text-sm font-bold text-[#F2F2F2] border-b border-[#242424] pb-1 flex items-center justify-between">
          <span>adarsh@portfolio</span>
          <span className="text-xs font-normal text-[#C8FF00]">[ONLINE]</span>
        </div>

        <div className="grid grid-cols-1 gap-1 text-[#A1A1A1] pt-1">
          <div><span className="text-[#C8FF00] font-semibold">OS:</span> {data.os}</div>
          <div><span className="text-[#C8FF00] font-semibold">Host:</span> {data.host}</div>
          <div><span className="text-[#C8FF00] font-semibold">Kernel:</span> {data.kernel}</div>
          <div><span className="text-[#C8FF00] font-semibold">Uptime:</span> {data.uptime}</div>
          <div><span className="text-[#C8FF00] font-semibold">Shell:</span> {data.shell}</div>
          <div><span className="text-[#C8FF00] font-semibold">Terminal:</span> {data.terminal}</div>
          <div><span className="text-[#C8FF00] font-semibold">CPU:</span> {data.cpu}</div>
          <div><span className="text-[#C8FF00] font-semibold">Memory:</span> {data.memory}</div>
          <div><span className="text-[#C8FF00] font-semibold">Session:</span> {data.user}</div>
        </div>

        {/* Color Palette Bar */}
        <div className="flex gap-1 pt-3" aria-hidden="true">
          <span className="w-4 h-3 rounded-xs bg-[#080808] border border-[#242424]" />
          <span className="w-4 h-3 rounded-xs bg-[#242424]" />
          <span className="w-4 h-3 rounded-xs bg-[#666666]" />
          <span className="w-4 h-3 rounded-xs bg-[#A1A1A1]" />
          <span className="w-4 h-3 rounded-xs bg-[#F2F2F2]" />
          <span className="w-4 h-3 rounded-xs bg-[#C8FF00]" />
          <span className="w-4 h-3 rounded-xs bg-[#A3E635]" />
          <span className="w-4 h-3 rounded-xs bg-[#60A5FA]" />
          <span className="w-4 h-3 rounded-xs bg-[#FB7185]" />
        </div>
      </div>
    </div>
  );
};
