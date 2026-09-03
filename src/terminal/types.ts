export type CommandCategory = "profile" | "work" | "connect" | "system" | "utility" | "easter-egg";

export type ResultType =
  | "text"
  | "section"
  | "project-list"
  | "project-detail"
  | "skills"
  | "timeline"
  | "link"
  | "table"
  | "system"
  | "error"
  | "loading"
  | "clear";

export interface TerminalAction {
  label: string;
  command?: string;
  url?: string;
  isExternal?: boolean;
}

export interface CommandResult {
  id: string;
  command: string;
  timestamp: number;
  type: ResultType;
  title?: string;
  text?: string;
  data?: unknown;
  actions?: TerminalAction[];
  isError?: boolean;
}

export interface ParsedCommand {
  raw: string;
  name: string;
  args: string[];
  flags: Record<string, string | boolean>;
}

export interface CommandContext {
  command: string;
  args: string[];
  flags: Record<string, string | boolean>;
  raw: string;
  execute: (cmd: string) => Promise<void>;
  clear: () => void;
  history: string[];
}

export interface CommandDefinition {
  name: string;
  aliases?: string[];
  description: string;
  usage: string;
  category: CommandCategory;
  flags?: Record<string, string>;
  handler: (context: CommandContext) => Promise<CommandResult> | CommandResult;
  getSuggestions?: (args: string[]) => string[];
}
