import { CommandDefinition, CommandResult } from "@/terminal/types";

export const resumeCommand: CommandDefinition = {
  name: "resume",
  aliases: ["cv"],
  description: "View or download the official verified curriculum vitae",
  usage: "resume",
  category: "work",
  handler: (): CommandResult => {
    return {
      id: `resume-${Date.now()}`,
      command: "resume",
      timestamp: Date.now(),
      type: "link",
      title: "CURRICULUM VITAE // ADARSH SINGH",
      text:
        "Document: Adarsh_Singh_Resume.pdf\nFormat: Standard Single-Page Engineering Format\nLast Verified: 2026",
      actions: [
        {
          label: "[ VIEW RESUME (PDF) ]",
          url: "/resume.pdf",
          isExternal: true,
        },
        {
          label: "[ DOWNLOAD RESUME ]",
          url: "/resume.pdf",
          isExternal: true,
        },
        {
          label: "[ CONTACT ADARSH ]",
          command: "contact",
        },
      ],
    };
  },
};
