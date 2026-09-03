import { CommandDefinition, CommandResult } from "@/terminal/types";
import { fetchGitHubData } from "@/services/github/client";

export const githubCommand: CommandDefinition = {
  name: "github",
  aliases: ["gh"],
  description: "Explore GitHub profile, pinned repositories, and activity stats",
  usage: "github [--all | --recent | --search <query>]",
  category: "connect",
  flags: {
    "--all": "Display all repositories",
    "--recent": "Display most recently updated repositories",
    "--search <q>": "Filter repositories by keyword",
  },
  handler: async ({ flags, args }): Promise<CommandResult> => {
    const data = await fetchGitHubData();
    let repos = [...data.repos];

    const searchQuery = (flags.search as string) || (args.length > 0 ? args.join(" ") : "");

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      repos = repos.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.language.toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q))
      );
    } else if (flags.recent) {
      repos = repos.slice(0, 3);
    } else if (!flags.all) {
      // Default view: top 4
      repos = repos.slice(0, 4);
    }

    return {
      id: `gh-${Date.now()}`,
      command: "github",
      timestamp: Date.now(),
      type: "system",
      title: `GITHUB // @${data.profile.username.toUpperCase()}`,
      data: {
        profile: data.profile,
        repos,
        source: data.source,
        searchQuery: searchQuery || undefined,
      },
      actions: [
        {
          label: "[ OPEN GITHUB PROFILE ↗ ]",
          url: data.profile.url,
          isExternal: true,
        },
        {
          label: "[ VIEW ALL REPOSITORIES ]",
          command: "github --all",
        },
        {
          label: "[ RECENT REPOSITORIES ]",
          command: "github --recent",
        },
      ],
    };
  },
};
