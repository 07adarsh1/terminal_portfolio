import { registry } from "./registry";
import { parseCommand } from "./parser";
import { matchScore } from "./fuzzyMatch";
import { projects } from "@/data/projects";
import { getAllSkills } from "@/data/skills";
import { TERMINAL_CONSTANTS } from "./constants";

export interface AutocompleteSuggestion {
  value: string;
  display: string;
  description?: string;
  type: "command" | "project" | "skill" | "flag";
}

export function getAutocompleteSuggestions(
  input: string,
  limit: number = TERMINAL_CONSTANTS.MAX_AUTOCOMPLETE_SUGGESTIONS
): AutocompleteSuggestion[] {
  const trimmed = input.trimStart();
  if (!trimmed) {
    return [];
  }

  const parsed = parseCommand(input);
  const words = input.trimEnd().split(/\s+/);

  // If user has typed a command and is typing arguments
  if (words.length > 1 || (words.length === 1 && input.endsWith(" "))) {
    const cmdName = parsed.name.toLowerCase();
    const currentArg = input.endsWith(" ") ? "" : words[words.length - 1];

    // Project arguments
    if (cmdName === "project") {
      const candidates = projects.map((p) => ({
        value: `project ${p.slug}`,
        display: p.slug,
        description: p.name,
        type: "project" as const,
      }));

      return rankSuggestions(candidates, currentArg, limit);
    }

    // Skills arguments
    if (cmdName === "skills") {
      const skills = getAllSkills();
      const candidates = skills.map((s) => ({
        value: `skills ${s.toLowerCase()}`,
        display: s,
        description: "Skill",
        type: "skill" as const,
      }));

      return rankSuggestions(candidates, currentArg, limit);
    }

    // GitHub flags
    if (cmdName === "github" || cmdName === "gh") {
      const flags = [
        { value: "github --all", display: "--all", description: "All repositories", type: "flag" as const },
        { value: "github --recent", display: "--recent", description: "Recent repositories", type: "flag" as const },
        { value: "github --search", display: "--search", description: "Search repositories", type: "flag" as const },
      ];
      return rankSuggestions(flags, currentArg, limit);
    }

    // Man command arguments
    if (cmdName === "man") {
      const cmds = registry.getAll().map((c) => ({
        value: `man ${c.name}`,
        display: c.name,
        description: c.description,
        type: "command" as const,
      }));
      return rankSuggestions(cmds, currentArg, limit);
    }

    // Command-specific custom provider if defined
    const def = registry.get(cmdName);
    if (def && def.getSuggestions) {
      const custom = def.getSuggestions(parsed.args).map((s) => ({
        value: `${cmdName} ${s}`,
        display: s,
        type: "command" as const,
      }));
      return rankSuggestions(custom, currentArg, limit);
    }

    return [];
  }

  // Otherwise, user is typing the primary command name
  const candidates: AutocompleteSuggestion[] = [];
  for (const cmd of registry.getAll()) {
    candidates.push({
      value: cmd.name,
      display: cmd.name,
      description: cmd.description,
      type: "command",
    });
    if (cmd.aliases) {
      for (const alias of cmd.aliases) {
        candidates.push({
          value: alias,
          display: alias,
          description: `Alias for ${cmd.name}`,
          type: "command",
        });
      }
    }
  }

  return rankSuggestions(candidates, parsed.name, limit);
}

function rankSuggestions(
  items: AutocompleteSuggestion[],
  query: string,
  limit: number
): AutocompleteSuggestion[] {
  if (!query) {
    return items.slice(0, limit);
  }

  const scored = items
    .map((item) => {
      const score = matchScore(item.display, query);
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((e) => e.item);
}
