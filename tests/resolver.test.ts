import { describe, it, expect, beforeAll } from "vitest";
import { registerAllCommands } from "../src/commands";
import { resolveCommand } from "../src/terminal/resolver";
import { parseCommand } from "../src/terminal/parser";

describe("Command Resolver", () => {
  beforeAll(() => {
    registerAllCommands();
  });

  it("resolves exact primary commands", () => {
    const parsed = parseCommand("about");
    const { definition } = resolveCommand(parsed);
    expect(definition).toBeDefined();
    expect(definition?.name).toBe("about");
  });

  it("resolves command aliases", () => {
    const parsedGh = parseCommand("gh");
    expect(resolveCommand(parsedGh).definition?.name).toBe("github");

    const parsedProj = parseCommand("proj");
    expect(resolveCommand(parsedProj).definition?.name).toBe("projects");

    const parsedCv = parseCommand("cv");
    expect(resolveCommand(parsedCv).definition?.name).toBe("resume");

    const parsedEdu = parseCommand("edu");
    expect(resolveCommand(parsedEdu).definition?.name).toBe("education");

    const parsedCls = parseCommand("cls");
    expect(resolveCommand(parsedCls).definition?.name).toBe("clear");
  });

  it("returns error result with closest suggestion for typos", () => {
    const parsed = parseCommand("hlp");
    const { definition, errorResult } = resolveCommand(parsed);
    expect(definition).toBeUndefined();
    expect(errorResult).toBeDefined();
    expect(errorResult?.isError).toBe(true);
    expect(errorResult?.text).toContain("Did you mean: help?");
  });

  it("returns generic help message when no close match exists", () => {
    const parsed = parseCommand("xyz987random");
    const { errorResult } = resolveCommand(parsed);
    expect(errorResult?.text).toContain("Type help to see available commands.");
  });
});
