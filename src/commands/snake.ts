import { CommandDefinition, CommandResult } from "@/terminal/types";

export const snakeCommand: CommandDefinition = {
  name: "snake",
  aliases: [],
  description: "Launch simulated ASCII terminal snake mini-game",
  usage: "snake",
  category: "easter-egg",
  handler: (): CommandResult => {
    return {
      id: `snake-${Date.now()}`,
      command: "snake",
      timestamp: Date.now(),
      type: "section",
      title: "TERMINAL SNAKE MODULE",
      data: { isSnakeGame: true },
      actions: [
        { label: "[ HELP ]", command: "help" },
        { label: "[ PROJECTS ]", command: "projects" },
      ],
    };
  },
};
