import { describe, it, expect } from "vitest";
import { parseCommand } from "../src/terminal/parser";

describe("Terminal Command Parser", () => {
  it("handles empty and whitespace input", () => {
    expect(parseCommand("")).toEqual({ raw: "", name: "", args: [], flags: {} });
    expect(parseCommand("   ")).toEqual({ raw: "   ", name: "", args: [], flags: {} });
  });

  it("parses single command case-insensitively", () => {
    const result = parseCommand("HELP");
    expect(result.name).toBe("help");
    expect(result.args).toEqual([]);
    expect(result.flags).toEqual({});
  });

  it("parses command with positional arguments", () => {
    const result = parseCommand("project skillsnap");
    expect(result.name).toBe("project");
    expect(result.args).toEqual(["skillsnap"]);
  });

  it("parses quoted arguments correctly", () => {
    const result = parseCommand('echo "Hello World" \'Developer Terminal\'');
    expect(result.name).toBe("echo");
    expect(result.args).toEqual(["Hello World", "Developer Terminal"]);
  });

  it("parses boolean flags", () => {
    const result = parseCommand("github --all");
    expect(result.name).toBe("github");
    expect(result.flags.all).toBe(true);
  });

  it("parses valued flags with space and equal sign", () => {
    const res1 = parseCommand("github --search react");
    expect(res1.name).toBe("github");
    expect(res1.flags.search).toBe("react");

    const res2 = parseCommand("github --search=nlp");
    expect(res2.name).toBe("github");
    expect(res2.flags.search).toBe("nlp");
  });

  it("handles mixed flags and positional arguments", () => {
    const result = parseCommand("project velora --verbose");
    expect(result.name).toBe("project");
    expect(result.args).toEqual(["velora"]);
    expect(result.flags.verbose).toBe(true);
  });
});
