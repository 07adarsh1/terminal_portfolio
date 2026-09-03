import { CommandDefinition, CommandResult } from "@/terminal/types";

export const dateCommand: CommandDefinition = {
  name: "date",
  aliases: [],
  description: "Display current system date and UTC time",
  usage: "date",
  category: "utility",
  handler: (): CommandResult => {
    const now = new Date();
    return {
      id: `date-${Date.now()}`,
      command: "date",
      timestamp: Date.now(),
      type: "text",
      text: `${now.toUTCString()} [${now.toString()}]`,
    };
  },
};
