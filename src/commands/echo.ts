import { CommandDefinition, CommandResult } from "@/terminal/types";

export const echoCommand: CommandDefinition = {
  name: "echo",
  aliases: [],
  description: "Print text arguments back to terminal output",
  usage: "echo <text>",
  category: "utility",
  handler: ({ args }): CommandResult => {
    return {
      id: `echo-${Date.now()}`,
      command: `echo ${args.join(" ")}`,
      timestamp: Date.now(),
      type: "text",
      text: args.join(" "),
    };
  },
};
