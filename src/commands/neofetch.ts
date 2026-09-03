import { CommandDefinition, CommandResult } from "@/terminal/types";
import { profile } from "@/data/profile";

export const neofetchCommand: CommandDefinition = {
  name: "neofetch",
  aliases: [],
  description: "Display portfolio system configuration and ASCII emblem",
  usage: "neofetch",
  category: "system",
  handler: (): CommandResult => {
    return {
      id: `neofetch-${Date.now()}`,
      command: "neofetch",
      timestamp: Date.now(),
      type: "system",
      title: "ADARSH / TERMINAL OS v1.0",
      data: {
        os: "AdarshOS v1.0 (Next.js 15 / TypeScript)",
        host: "Vercel Serverless Edge",
        kernel: "React 19.x",
        uptime: "100%",
        packages: "Tailwind CSS v4, Motion, Lucide",
        shell: "portfolio-sh 1.0",
        terminal: "JetBrains Mono / WebTerminal",
        cpu: "Full-Stack + AI Engineering Core",
        memory: "9.6 / 10 CGPA (SRM IST)",
        user: `${profile.username} @ SRM Institute of Science and Technology`,
      },
    };
  },
};
