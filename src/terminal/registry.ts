import { CommandDefinition } from "./types";

class CommandRegistry {
  private commands: Map<string, CommandDefinition> = new Map();
  private aliasMap: Map<string, string> = new Map();

  /**
   * Register a command definition.
   */
  public register(cmd: CommandDefinition): void {
    const primaryName = cmd.name.toLowerCase();
    this.commands.set(primaryName, cmd);

    if (cmd.aliases) {
      for (const alias of cmd.aliases) {
        this.aliasMap.set(alias.toLowerCase(), primaryName);
      }
    }
  }

  /**
   * Resolve a command by name or alias.
   */
  public get(nameOrAlias: string): CommandDefinition | undefined {
    const key = nameOrAlias.toLowerCase();
    if (this.commands.has(key)) {
      return this.commands.get(key);
    }
    const resolvedName = this.aliasMap.get(key);
    if (resolvedName && this.commands.has(resolvedName)) {
      return this.commands.get(resolvedName);
    }
    return undefined;
  }

  /**
   * Get all registered command definitions.
   */
  public getAll(): CommandDefinition[] {
    return Array.from(this.commands.values());
  }

  /**
   * Get all command names including aliases.
   */
  public getAllNamesAndAliases(): string[] {
    const list: string[] = [];
    for (const cmd of this.commands.values()) {
      list.push(cmd.name);
      if (cmd.aliases) {
        list.push(...cmd.aliases);
      }
    }
    return list;
  }
}

export const registry = new CommandRegistry();
