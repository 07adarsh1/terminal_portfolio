import { CommandDefinition, CommandResult } from "@/terminal/types";
import { certifications } from "@/data/certifications";

export const certificationsCommand: CommandDefinition = {
  name: "certifications",
  aliases: [],
  description: "View verified industry and academic certifications",
  usage: "certifications",
  category: "profile",
  handler: (): CommandResult => {
    return {
      id: `certs-${Date.now()}`,
      command: "certifications",
      timestamp: Date.now(),
      type: "section",
      title: "PROFESSIONAL CERTIFICATIONS",
      data: certifications,
      actions: [
        { label: "[ VIEW SKILLS ]", command: "skills" },
        { label: "[ VIEW EDUCATION ]", command: "education" },
      ],
    };
  },
};
