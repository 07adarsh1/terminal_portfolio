import { registry } from "./registry";
import { CommandDefinition, CommandResult, ParsedCommand } from "./types";
import { matchScore } from "./fuzzyMatch";

export interface ResolvedCommand {
  definition?: CommandDefinition;
  errorResult?: CommandResult;
}

export function resolveCommand(parsed: ParsedCommand): ResolvedCommand {
  if (!parsed.name) {
    return {};
  }

  const def = registry.get(parsed.name);
  if (def) {
    return { definition: def };
  }

  // Find closest matching command
  const allNames = registry.getAllNamesAndAliases();
  let bestScore = 0;
  let bestMatch = "";

  for (const name of allNames) {
    const score = matchScore(name, parsed.name);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = name;
    }
  }

  const suggestionText =
    bestScore >= 30
      ? `Did you mean: ${bestMatch}?`
      : "Type help to see available commands.";

  const errorResult: CommandResult = {
    id: `err-${Date.now()}`,
    command: parsed.raw,
    timestamp: Date.now(),
    type: "error",
    title: `command not found: ${parsed.name}`,
    text: suggestionText,
    isError: true,
    actions: [
      {
        label: "[ HELP ]",
        command: "help",
      },
      ...(bestScore >= 30
        ? [
            {
              label: `[ RUN ${bestMatch.toUpperCase()} ]`,
              command: bestMatch,
            },
          ]
        : []),
    ],
  };

  return { errorResult };
}
