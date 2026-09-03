import { describe, it, expect } from "vitest";
import { CommandHistory } from "../src/terminal/history";

describe("Command History", () => {
  it("pushes and navigates history with ArrowUp/Down", () => {
    const history = new CommandHistory();
    history.clear();

    history.push("help");
    history.push("projects");
    history.push("about");

    expect(history.getAll()).toEqual(["help", "projects", "about"]);

    // Up navigation
    expect(history.navigateUp("")).toBe("about");
    expect(history.navigateUp("about")).toBe("projects");
    expect(history.navigateUp("projects")).toBe("help");
    expect(history.navigateUp("help")).toBe("help"); // stops at start

    // Down navigation
    expect(history.navigateDown()).toBe("projects");
    expect(history.navigateDown()).toBe("about");
    expect(history.navigateDown()).toBe(""); // returns to temp buffer
  });

  it("does not store duplicate consecutive entries", () => {
    const history = new CommandHistory();
    history.clear();

    history.push("skills");
    history.push("skills");
    expect(history.getAll()).toEqual(["skills"]);
  });

  it("ignores whitespace-only inputs", () => {
    const history = new CommandHistory();
    history.clear();

    history.push("   ");
    expect(history.getAll()).toEqual([]);
  });
});
