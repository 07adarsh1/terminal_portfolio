import { CommandDefinition, CommandResult } from "@/terminal/types";
import { achievements } from "@/data/achievements";

export const achievementsCommand: CommandDefinition = {
  name: "achievements",
  aliases: ["ach"],
  description: "Review hackathons, algorithmic problem solving, and awards",
  usage: "achievements",
  category: "profile",
  handler: (): CommandResult => {
    return {
      id: `ach-${Date.now()}`,
      command: "achievements",
      timestamp: Date.now(),
      type: "section",
      title: "KEY ACHIEVEMENTS & MILESTONES",
      data: achievements,
      actions: [
        { label: "[ INSPECT SOULNEST (SIH) ]", command: "project soulnest" },
        { label: "[ VIEW SKILLS ]", command: "skills" },
      ],
    };
  },
};
