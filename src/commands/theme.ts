import { CommandDefinition, CommandResult } from "@/terminal/types";
import { THEMES, ThemeName, getStoredTheme, setStoredTheme } from "@/terminal/themes";

export const themeCommand: CommandDefinition = {
  name: "theme",
  aliases: [],
  description: "Switch or list available terminal color palettes",
  usage: "theme [default | dracula | catppuccin | nord | amber]",
  category: "system",
  handler: ({ args }): CommandResult => {
    const current = getStoredTheme();

    if (args.length === 0) {
      const themeList = Object.values(THEMES)
        .map(
          (t) =>
            `${t.name === current ? "●" : "○"} ${t.name.padEnd(12)} - ${t.description}${
              t.name === current ? " [ACTIVE]" : ""
            }`
        )
        .join("\n");

      return {
        id: `theme-${Date.now()}`,
        command: "theme",
        timestamp: Date.now(),
        type: "section",
        title: "TERMINAL THEME ENGINE",
        text: `Active theme: ${current.toUpperCase()}\n\nAvailable themes:\n${themeList}\n\nUsage: theme <name> (e.g. 'theme dracula' or 'theme default')`,
        actions: Object.keys(THEMES).map((name) => ({
          label: `[ ${name.toUpperCase()} ]`,
          command: `theme ${name}`,
        })),
      };
    }

    const requested = args[0].toLowerCase() as ThemeName;

    if (requested in THEMES) {
      setStoredTheme(requested);
      const themeInfo = THEMES[requested];

      return {
        id: `theme-${Date.now()}`,
        command: `theme ${requested}`,
        timestamp: Date.now(),
        type: "section",
        title: `THEME APPLIED: ${requested.toUpperCase()}`,
        text: `Switched palette to ${themeInfo.label}.\n${themeInfo.description}`,
        actions: [
          { label: "[ RESET DEFAULT ]", command: "theme default" },
          { label: "[ HELP ]", command: "help" },
        ],
      };
    }

    return {
      id: `theme-${Date.now()}`,
      command: `theme ${args[0]}`,
      timestamp: Date.now(),
      type: "error",
      title: "UNKNOWN THEME",
      text: `Unknown theme: "${args[0]}".\n\nAvailable options: ${Object.keys(THEMES).join(", ")}.`,
      actions: Object.keys(THEMES).map((name) => ({
        label: `[ ${name.toUpperCase()} ]`,
        command: `theme ${name}`,
      })),
      isError: true,
    };
  },
  getSuggestions: () => Object.keys(THEMES),
};
