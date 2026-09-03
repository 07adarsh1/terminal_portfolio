import { CommandDefinition, CommandResult } from "@/terminal/types";
import { profile } from "@/data/profile";

export const whoamiCommand: CommandDefinition = {
  name: "whoami",
  aliases: [],
  description: "Display current terminal user session identity",
  usage: "whoami",
  category: "utility",
  handler: (): CommandResult => {
    return {
      id: `whoami-${Date.now()}`,
      command: "whoami",
      timestamp: Date.now(),
      type: "text",
      text: `${profile.username} (guest visitor on ${profile.name}'s interactive portfolio)`,
    };
  },
};
