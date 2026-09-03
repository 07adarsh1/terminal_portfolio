import { describe, it, expect } from "vitest";
import { profile } from "../src/data/profile";
import { social } from "../src/data/social";

describe("Landing Page Data & Identity Model", () => {
  it("has the verified core identity", () => {
    expect(profile.name).toBe("Adarsh Singh");
    expect(profile.username).toBe("07adarsh1");
    expect(profile.positioning).toContain("Software Engineering");
    expect(profile.institution).toContain("SRM Institute of Science and Technology");
    expect(profile.cgpa).toBe("9.6/10");
  });

  it("exposes verified direct social and resume assets", () => {
    expect(social.github).toContain("github.com/07adarsh1");
    expect(social.linkedin).toContain("linkedin.com/in/adarshsingh77");
    expect(social.email).toBe("adarshsingh011a@gmail.com");
  });
});
