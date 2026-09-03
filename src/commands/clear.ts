import { CommandDefinition, CommandResult } from "@/terminal/types";

export const clearCommand: CommandDefinition = {
  name: "clear",
  aliases: ["cls"],
  description: "Clear the terminal viewport history",
  usage: "clear",
  category: "system",
  handler: ({ clear }): CommandResult => {
    clear();
    return {
      id: `clear-${Date.now()}`,
      command: "clear",
      timestamp: Date.now(),
      type: "clear",
    };
  },
};
