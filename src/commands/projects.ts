import { CommandDefinition, CommandResult } from "@/terminal/types";
import { projects } from "@/data/projects";

export const projectsCommand: CommandDefinition = {
  name: "projects",
  aliases: ["proj"],
  description: "List all featured engineering projects and case studies",
  usage: "projects",
  category: "work",
  handler: (): CommandResult => {
    return {
      id: `projects-${Date.now()}`,
      command: "projects",
      timestamp: Date.now(),
      type: "project-list",
      title: "FEATURED ENGINEERING PROJECTS",
      data: projects,
      actions: projects.map((p) => ({
        label: `[ INSPECT ${p.name.toUpperCase()} ]`,
        command: `project ${p.slug}`,
      })),
    };
  },
};
