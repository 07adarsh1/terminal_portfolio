import { describe, it, expect, beforeAll } from "vitest";
import { registry } from "../src/terminal/registry";
import { registerAllCommands } from "../src/commands";
import { CommandContext } from "../src/terminal/types";

describe("Command Handlers", () => {
  beforeAll(() => {
    registerAllCommands();
  });

  const dummyContext = (cmd: string, args: string[] = [], flags = {}): CommandContext => ({
    command: cmd,
    args,
    flags,
    raw: cmd,
    execute: async () => {},
    clear: () => {},
    history: [],
  });

  it("handles 'about' command", async () => {
    const cmd = registry.get("about");
    expect(cmd).toBeDefined();
    const res = await cmd!.handler(dummyContext("about"));
    expect(res.type).toBe("section");
    expect(res.title).toContain("ADARSH SINGH");
  });

  it("handles 'projects' command", async () => {
    const cmd = registry.get("projects");
    const res = await cmd!.handler(dummyContext("projects"));
    expect(res.type).toBe("project-list");
    expect(Array.isArray(res.data)).toBe(true);
  });

  it("handles 'project' command with valid slug", async () => {
    const cmd = registry.get("project");
    const res = await cmd!.handler(dummyContext("project", ["skillsnap"]));
    expect(res.type).toBe("project-detail");
    expect(res.title).toContain("SKILLSNAP");
  });

  it("handles 'project' command with missing argument", async () => {
    const cmd = registry.get("project");
    const res = await cmd!.handler(dummyContext("project", []));
    expect(res.isError).toBe(true);
    expect(res.title).toContain("missing argument");
  });

  it("handles 'experience' command with honest empty state", async () => {
    const cmd = registry.get("experience");
    const res = await cmd!.handler(dummyContext("experience"));
    expect(res.type).toBe("timeline");
    expect(res.text).toContain("No formal professional experience listed");
  });

  it("handles 'resume' command with view and download actions", async () => {
    const cmd = registry.get("resume");
    const res = await cmd!.handler(dummyContext("resume"));
    expect(res.type).toBe("link");
    expect(res.actions?.some((a) => a.url === "/resume.pdf")).toBe(true);
  });

  it("handles 'contact' command", async () => {
    const cmd = registry.get("contact");
    const res = await cmd!.handler(dummyContext("contact"));
    expect(res.type).toBe("link");
    expect(res.actions?.some((a) => a.url?.includes("adarshsingh011a@gmail.com"))).toBe(true);
  });
});
