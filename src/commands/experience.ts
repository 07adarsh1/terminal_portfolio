import { CommandDefinition, CommandResult } from "@/terminal/types";
import { experience, experienceEmptyNotice } from "@/data/experience";

export const experienceCommand: CommandDefinition = {
  name: "experience",
  aliases: ["exp"],
  description: "Inspect professional software engineering experience",
  usage: "experience",
  category: "profile",
  handler: (): CommandResult => {
    return {
      id: `exp-${Date.now()}`,
      command: "experience",
      timestamp: Date.now(),
      type: "timeline",
      title: "PROFESSIONAL EXPERIENCE",
      data: {
        items: experience,
        emptyNotice: experienceEmptyNotice,
      },
      text:
        experience.length === 0
          ? `${experienceEmptyNotice}\nCurrently focused on full-time undergraduate studies at SRM Institute of Science and Technology (B.Tech CSE, 2023–2027, CGPA 9.6/10) alongside deep production project builds and hackathons.`
          : undefined,
      actions: [
        { label: "[ VIEW PROJECTS ]", command: "projects" },
        { label: "[ VIEW EDUCATION ]", command: "education" },
        { label: "[ CONTACT ADARSH ]", command: "contact" },
      ],
    };
  },
};
