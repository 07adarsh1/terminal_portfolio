import { CommandDefinition, CommandResult } from "@/terminal/types";
import { commandDocs } from "@/data/commands";

export const helpCommand: CommandDefinition = {
  name: "help",
  aliases: ["?"],
  description: "List available commands with categories and usage info",
  usage: "help [command]",
  category: "system",
  handler: ({ args }): CommandResult => {
    if (args.length > 0) {
      const target = args[0].toLowerCase();
      const doc = commandDocs.find(
        (c) => c.name === target || c.aliases.includes(target)
      );

      if (doc) {
        return {
          id: `help-${Date.now()}`,
          command: `help ${target}`,
          timestamp: Date.now(),
          type: "section",
          title: `MANUAL: ${doc.name.toUpperCase()}`,
          text: `${doc.description}\n\nUsage: ${doc.usage}\nAliases: ${doc.aliases.length ? doc.aliases.join(", ") : "none"}\nCategory: ${doc.category}`,
          actions: [
            {
              label: `[ RUN ${doc.name.toUpperCase()} ]`,
              command: doc.name,
            },
          ],
        };
      }
    }

    return {
      id: `help-${Date.now()}`,
      command: "help",
      timestamp: Date.now(),
      type: "table",
      title: "ADARSH / TERMINAL — COMMAND DIRECTORY",
      data: commandDocs,
      actions: [
        { label: "[ ABOUT ]", command: "about" },
        { label: "[ PROJECTS ]", command: "projects" },
        { label: "[ SKILLS ]", command: "skills" },
        { label: "[ RESUME ]", command: "resume" },
        { label: "[ CONTACT ]", command: "contact" },
      ],
    };
  },
  getSuggestions: () => commandDocs.map((c) => c.name),
};
