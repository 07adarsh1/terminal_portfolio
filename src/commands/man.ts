import { CommandDefinition, CommandResult } from "@/terminal/types";
import { commandDocs } from "@/data/commands";
import { profile } from "@/data/profile";

export const manCommand: CommandDefinition = {
  name: "man",
  aliases: [],
  description: "Display the manual reference page for any command",
  usage: "man <command>",
  category: "system",
  handler: ({ args }): CommandResult => {
    if (args.length === 0) {
      return {
        id: `man-${Date.now()}`,
        command: "man",
        timestamp: Date.now(),
        type: "error",
        title: "What manual page do you want?",
        text: "For example, try: man project\nAvailable commands: " +
          commandDocs.map((c) => c.name).join(", "),
        isError: true,
      };
    }

    const query = args[0].toLowerCase();

    // Easter egg / developer journey: `man adarsh`
    if (query === "adarsh" || query === "07adarsh1") {
      return {
        id: `man-adarsh-${Date.now()}`,
        command: `man ${query}`,
        timestamp: Date.now(),
        type: "section",
        title: "MANUAL: ADARSH(1)",
        text: `NAME\n    Adarsh Singh — Computer Science Engineer & Product Builder\n\nSYNOPSIS\n    adarsh [--study | --build | --hackathon | --dsa]\n\nDESCRIPTION\n    ${profile.summary}\n\nATTRIBUTES\n    Institution: ${profile.institution}\n    Degree:      ${profile.degree} (2023–2027)\n    Academic:    CGPA ${profile.cgpa}\n    LeetCode:    180+ problems solved\n    SIH:         Smart India Hackathon 2025 Qualifier`,
        actions: [
          { label: "[ INSPECT PROJECTS ]", command: "projects" },
          { label: "[ GET RESUME ]", command: "resume" },
          { label: "[ CONTACT ]", command: "contact" },
        ],
      };
    }

    const doc = commandDocs.find(
      (c) => c.name === query || c.aliases.includes(query)
    );

    if (!doc) {
      return {
        id: `man-err-${Date.now()}`,
        command: `man ${query}`,
        timestamp: Date.now(),
        type: "error",
        title: `No manual entry for ${query}`,
        text: "Try: man help or man project",
        isError: true,
      };
    }

    return {
      id: `man-${doc.name}-${Date.now()}`,
      command: `man ${query}`,
      timestamp: Date.now(),
      type: "system",
      title: `MANUAL PAGE: ${doc.name.toUpperCase()}(1)`,
      data: doc,
      actions: [
        { label: `[ EXECUTE ${doc.name.toUpperCase()} ]`, command: doc.name },
      ],
    };
  },
  getSuggestions: () => [...commandDocs.map((c) => c.name), "adarsh"],
};
