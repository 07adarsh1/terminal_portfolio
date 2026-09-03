import { CommandDefinition, CommandResult } from "@/terminal/types";
import { skillCategories, searchSkills } from "@/data/skills";

export const skillsCommand: CommandDefinition = {
  name: "skills",
  aliases: [],
  description: "Display categorized technical competencies or filter by keyword",
  usage: "skills [category | keyword]",
  category: "profile",
  handler: ({ args }): CommandResult => {
    if (args.length > 0) {
      const query = args.join(" ").trim();
      const results = searchSkills(query);

      return {
        id: `skills-search-${Date.now()}`,
        command: `skills ${query}`,
        timestamp: Date.now(),
        type: "skills",
        title: `SKILLS MATCHING: "${query.toUpperCase()}"`,
        data: results,
        actions: results.relatedProjects.map((p) => ({
          label: `[ INSPECT ${p.name.toUpperCase()} ]`,
          command: `project ${p.slug}`,
        })),
      };
    }

    return {
      id: `skills-${Date.now()}`,
      command: "skills",
      timestamp: Date.now(),
      type: "skills",
      title: "TECHNICAL STACK & COMPETENCIES",
      data: {
        categories: skillCategories,
      },
      actions: [
        { label: "[ FILTER: BACKEND ]", command: "skills backend" },
        { label: "[ FILTER: AI ]", command: "skills ai" },
        { label: "[ FILTER: REACT ]", command: "skills react" },
      ],
    };
  },
};
