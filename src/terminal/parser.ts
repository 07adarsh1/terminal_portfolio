import { ParsedCommand } from "./types";

/**
 * Tokenize a command line string taking into account quotes and flags.
 * E.g.: `github --search "AI Resume" --all`
 * -> name: "github", args: [], flags: { search: "AI Resume", all: true }
 */
export function parseCommand(input: string): ParsedCommand {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      raw: input,
      name: "",
      args: [],
      flags: {},
    };
  }

  // Tokenize considering quoted strings
  const tokens: string[] = [];
  let currentToken = "";
  let inDoubleQuote = false;
  let inSingleQuote = false;
  let isEscaped = false;

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];

    if (isEscaped) {
      currentToken += char;
      isEscaped = false;
      continue;
    }

    if (char === "\\") {
      isEscaped = true;
      continue;
    }

    if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
      continue;
    }

    if (char === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
      continue;
    }

    if (/\s/.test(char) && !inDoubleQuote && !inSingleQuote) {
      if (currentToken.length > 0) {
        tokens.push(currentToken);
        currentToken = "";
      }
    } else {
      currentToken += char;
    }
  }

  if (currentToken.length > 0) {
    tokens.push(currentToken);
  }

  if (tokens.length === 0) {
    return { raw: input, name: "", args: [], flags: {} };
  }

  const name = tokens[0].toLowerCase();
  const rawArgs = tokens.slice(1);

  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 0; i < rawArgs.length; i++) {
    const token = rawArgs[i];

    if (token.startsWith("--")) {
      const flagPart = token.slice(2);
      if (flagPart.includes("=")) {
        const [key, val] = flagPart.split("=", 2);
        flags[key.toLowerCase()] = val;
      } else {
        // Look ahead to see if next token is a value or another flag
        const nextToken = rawArgs[i + 1];
        if (nextToken && !nextToken.startsWith("-")) {
          flags[flagPart.toLowerCase()] = nextToken;
          i++; // Skip the value token
        } else {
          flags[flagPart.toLowerCase()] = true;
        }
      }
    } else if (token.startsWith("-") && token.length > 1 && !/^\d+$/.test(token)) {
      // Short flag
      const flagPart = token.slice(1);
      const nextToken = rawArgs[i + 1];
      if (nextToken && !nextToken.startsWith("-")) {
        flags[flagPart.toLowerCase()] = nextToken;
        i++;
      } else {
        flags[flagPart.toLowerCase()] = true;
      }
    } else {
      args.push(token);
    }
  }

  return {
    raw: input,
    name,
    args,
    flags,
  };
}
