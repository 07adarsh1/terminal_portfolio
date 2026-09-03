import { describe, it, expect, beforeAll } from "vitest";
import { registerAllCommands } from "../src/commands";
import { getAutocompleteSuggestions } from "../src/terminal/autocomplete";

describe("Autocomplete Engine", () => {
  beforeAll(() => {
    registerAllCommands();
  });

  it("returns empty array for empty input", () => {
    expect(getAutocompleteSuggestions("")).toEqual([]);
    expect(getAutocompleteSuggestions("   ")).toEqual([]);
  });

  it("suggests commands on partial match", () => {
    const suggestions = getAutocompleteSuggestions("pro");
    expect(suggestions.length).toBeGreaterThan(0);
    const displays = suggestions.map((s) => s.display);
    expect(displays).toContain("projects");
    expect(displays).toContain("project");
  });

  it("suggests projects when typing 'project '", () => {
    const suggestions = getAutocompleteSuggestions("project ");
    expect(suggestions.length).toBe(3);
    const slugs = suggestions.map((s) => s.display);
    expect(slugs).toContain("skillsnap");
    expect(slugs).toContain("velora");
    expect(slugs).toContain("soulnest");
  });

  it("suggests skills when typing 'skills '", () => {
    const suggestions = getAutocompleteSuggestions("skills rea");
    expect(suggestions.length).toBeGreaterThan(0);
    const displays = suggestions.map((s) => s.display.toLowerCase());
    expect(displays.some((d) => d.includes("react"))).toBe(true);
  });

  it("caps suggestions at specified limit (default 5)", () => {
    const suggestions = getAutocompleteSuggestions("e");
    expect(suggestions.length).toBeLessThanOrEqual(5);
  });
});
