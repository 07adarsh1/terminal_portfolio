import { CommandDefinition, CommandResult } from "@/terminal/types";

export const historyCommand: CommandDefinition = {
  name: "history",
  aliases: [],
  description: "Display recent session command history",
  usage: "history",
  category: "system",
  handler: ({ history }): CommandResult => {
    if (history.length === 0) {
      return {
        id: `hist-${Date.now()}`,
        command: "history",
        timestamp: Date.now(),
        type: "text",
        text: "No previous commands in this session.",
      };
    }

    const lines = history.map((cmd, idx) => `  ${(idx + 1).toString().padStart(3, " ")}  ${cmd}`);

    return {
      id: `hist-${Date.now()}`,
      command: "history",
      timestamp: Date.now(),
      type: "text",
      title: "SESSION COMMAND HISTORY",
      text: lines.join("\n"),
    };
  },
};
