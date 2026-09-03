import { describe, it, expect } from "vitest";
import { projects, getProject } from "../src/data/projects";

describe("Verified Projects Data Model", () => {
  it("contains exactly the 3 verified projects", () => {
    expect(projects.length).toBe(3);
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain("skillsnap");
    expect(slugs).toContain("velora");
    expect(slugs).toContain("soulnest");
  });

  it("resolves project by id, slug, or name", () => {
    expect(getProject("skillsnap")).toBeDefined();
    expect(getProject("SkillSnap")).toBeDefined();
    expect(getProject("velora")).toBeDefined();
    expect(getProject("Velora")).toBeDefined();
    expect(getProject("soulnest")).toBeDefined();
  });

  it("does not contain lorem ipsum or dummy text", () => {
    for (const p of projects) {
      expect(p.description.toLowerCase()).not.toContain("lorem ipsum");
      expect(p.description.toLowerCase()).not.toContain("todo");
      expect(p.name.toLowerCase()).not.toContain("placeholder");
    }
  });
});
