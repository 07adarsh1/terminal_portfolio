import { CommandDefinition, CommandResult } from "@/terminal/types";
import { TERMINAL_CONSTANTS } from "@/terminal/constants";

export const pwdCommand: CommandDefinition = {
  name: "pwd",
  aliases: [],
  description: "Print the current simulated virtual working directory",
  usage: "pwd",
  category: "utility",
  handler: (): CommandResult => {
    return {
      id: `pwd-${Date.now()}`,
      command: "pwd",
      timestamp: Date.now(),
      type: "text",
      text: TERMINAL_CONSTANTS.ABSOLUTE_PATH,
    };
  },
};
