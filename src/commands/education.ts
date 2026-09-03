import { CommandDefinition, CommandResult } from "@/terminal/types";
import { education } from "@/data/education";

export const educationCommand: CommandDefinition = {
  name: "education",
  aliases: ["edu"],
  description: "View university degree, institution, period, and CGPA",
  usage: "education",
  category: "profile",
  handler: (): CommandResult => {
    return {
      id: `edu-${Date.now()}`,
      command: "education",
      timestamp: Date.now(),
      type: "section",
      title: "ACADEMIC BACKGROUND",
      data: education,
      actions: [
        { label: "[ VIEW ACHIEVEMENTS ]", command: "achievements" },
        { label: "[ VIEW CERTIFICATIONS ]", command: "certifications" },
      ],
    };
  },
};
