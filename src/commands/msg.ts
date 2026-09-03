import { CommandDefinition, CommandResult } from "@/terminal/types";

export const msgCommand: CommandDefinition = {
  name: "msg",
  aliases: ["message"],
  description: "Draft and dispatch a direct message or inquiry to Adarsh",
  usage: "msg [message text]",
  category: "connect",
  handler: ({ args, raw }): CommandResult => {
    // Strip "msg" prefix if text was supplied
    const initialText = args.length > 0 ? args.join(" ") : "";

    return {
      id: `msg-${Date.now()}`,
      command: raw,
      timestamp: Date.now(),
      type: "section",
      title: "DIRECT MESSAGE DISPATCH",
      data: { text: initialText },
      actions: [
        { label: "[ CONTACT INFO ]", command: "contact" },
        { label: "[ RESUME ]", command: "resume" },
      ],
    };
  },
};
