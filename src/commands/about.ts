import { CommandDefinition, CommandResult } from "@/terminal/types";
import { profile } from "@/data/profile";

export const aboutCommand: CommandDefinition = {
  name: "about",
  aliases: [],
  description: "Display executive summary, background, and academic standing",
  usage: "about",
  category: "profile",
  handler: (): CommandResult => {
    return {
      id: `about-${Date.now()}`,
      command: "about",
      timestamp: Date.now(),
      type: "section",
      title: "PROFILE // ADARSH SINGH",
      data: profile,
      actions: [
        { label: "[ VIEW PROJECTS ]", command: "projects" },
        { label: "[ VIEW SKILLS ]", command: "skills" },
        { label: "[ GET RESUME ]", command: "resume" },
        { label: "[ CONTACT ]", command: "contact" },
      ],
    };
  },
};
