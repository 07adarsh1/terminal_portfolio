import { CommandDefinition, CommandResult } from "@/terminal/types";
import { getProject, projects } from "@/data/projects";

export const projectCommand: CommandDefinition = {
  name: "project",
  aliases: [],
  description: "Open an in-depth case study for a specific project",
  usage: "project <name>",
  category: "work",
  handler: ({ args }): CommandResult => {
    if (args.length === 0) {
      return {
        id: `err-proj-${Date.now()}`,
        command: "project",
        timestamp: Date.now(),
        type: "error",
        title: "missing argument: project name",
        text: "Usage: project <name>\n\nAvailable projects:\n" +
          projects.map((p) => `• ${p.slug} — ${p.name}`).join("\n"),
        isError: true,
        actions: projects.map((p) => ({
          label: `[ ${p.name.toUpperCase()} ]`,
          command: `project ${p.slug}`,
        })),
      };
    }

    const query = args.join(" ").trim();
    const proj = getProject(query);

    if (!proj) {
      return {
        id: `err-proj-${Date.now()}`,
        command: `project ${query}`,
        timestamp: Date.now(),
        type: "error",
        title: `project not found: ${query}`,
        text: "Try running: projects to list all available case studies.",
        isError: true,
        actions: [
          { label: "[ LIST PROJECTS ]", command: "projects" },
          ...projects.map((p) => ({
            label: `[ ${p.name.toUpperCase()} ]`,
            command: `project ${p.slug}`,
          })),
        ],
      };
    }

    const actions = [
      { label: `[ SHAREABLE ROUTE ]`, url: `/projects/${proj.slug}`, isExternal: false },
    ];
    if (proj.live) {
      actions.push({ label: `[ LIVE DEMO ↗ ]`, url: proj.live, isExternal: true });
    }
    if (proj.source) {
      actions.push({ label: `[ SOURCE CODE ↗ ]`, url: proj.source, isExternal: true });
    }

    return {
      id: `proj-${proj.slug}-${Date.now()}`,
      command: `project ${query}`,
      timestamp: Date.now(),
      type: "project-detail",
      title: `${proj.name.toUpperCase()} // CASE STUDY`,
      data: proj,
      actions,
    };
  },
  getSuggestions: () => projects.map((p) => p.slug),
};
