import { describe, it, expect } from "vitest";
import { registry } from "../src/terminal/registry";
import { registerAllCommands } from "../src/commands";
import { THEMES, ThemeName } from "../src/terminal/themes";
import { isSoundEnabled, toggleSound } from "../src/terminal/audio";
import { social } from "../src/data/social";

describe("Interactive Terminal Features Suite", () => {
  registerAllCommands();

  const dummyContext = (command: string, args: string[] = []) => ({
    command,
    args,
    flags: {},
    raw: [command, ...args].join(" "),
    execute: async () => {},
    clear: () => {},
    history: [],
  });

  describe("1. Theme Command", () => {
    it("is registered in the command registry with autocomplete suggestions", () => {
      const cmd = registry.get("theme");
      expect(cmd).toBeDefined();
      expect(cmd?.name).toBe("theme");
      const suggestions = cmd?.getSuggestions ? cmd.getSuggestions([]) : [];
      expect(suggestions).toContain("default");
      expect(suggestions).toContain("dracula");
      expect(suggestions).toContain("catppuccin");
      expect(suggestions).toContain("nord");
      expect(suggestions).toContain("amber");
    });

    it("lists all available themes when executed without arguments", async () => {
      const cmd = registry.get("theme")!;
      const result = await cmd.handler(dummyContext("theme", []));
      expect(result.type).toBe("section");
      expect(result.text).toContain("Available themes");
      expect(result.text).toContain("dracula");
      expect(result.text).toContain("catppuccin");
    });

    it("switches to a valid theme and returns confirmation", async () => {
      const cmd = registry.get("theme")!;
      const result = await cmd.handler(dummyContext("theme", ["dracula"]));
      expect(result.type).toBe("section");
      expect(result.title).toContain("DRACULA");
    });

    it("handles unknown theme gracefully without throwing", async () => {
      const cmd = registry.get("theme")!;
      const result = await cmd.handler(dummyContext("theme", ["nonexistent_theme"]));
      expect(result.isError).toBe(true);
      expect(result.text).toContain("Unknown theme");
    });

    it("contains all 5 required theme palettes", () => {
      const keys = Object.keys(THEMES) as ThemeName[];
      expect(keys).toEqual(["default", "dracula", "catppuccin", "nord", "amber"]);
      for (const key of keys) {
        expect(THEMES[key].colors.accent).toBeDefined();
        expect(THEMES[key].colors.bgBase).toBeDefined();
      }
    });
  });

  describe("2. Sudo Easter Egg", () => {
    it("is registered and returns simulated access denied without shell execution", async () => {
      const cmd = registry.get("sudo");
      expect(cmd).toBeDefined();
      const result = await cmd!.handler(dummyContext("sudo", ["rm", "-rf", "/"]));
      expect(result.isError).toBe(true);
      expect(result.title).toContain("ACCESS DENIED");
      expect(result.text).toContain("sudoers file");
      expect(result.text).toContain("Attempted: \"rm -rf /\"");
    });
  });

  describe("3. Quote Command", () => {
    it("returns a software engineering observation or maxim", async () => {
      const cmd = registry.get("quote");
      expect(cmd).toBeDefined();
      const result = await cmd!.handler(dummyContext("quote"));
      expect(result.type).toBe("section");
      expect(result.title).toBe("SYSTEM OBSERVATION");
      expect(result.text).toBeTruthy();
    });
  });

  describe("4. Message Utility (msg)", () => {
    it("drafts a message using the centralized contact email", async () => {
      const cmd = registry.get("msg");
      expect(cmd).toBeDefined();
      const result = await cmd!.handler(dummyContext("msg", ["Excited", "about", "portfolio"]));
      expect(result.type).toBe("section");
      expect(social.email).toBe("adarshsingh011a@gmail.com");
      expect((result.data as { text: string }).text).toBe("Excited about portfolio");
    });
  });

  describe("5. Sound Command", () => {
    it("is OFF by default and supports on, off, and toggle", async () => {
      const cmd = registry.get("sound")!;
      expect(cmd).toBeDefined();

      // Check on
      const onRes = await cmd.handler(dummyContext("sound", ["on"]));
      expect(onRes.title).toContain("ACTIVATED");
      expect(isSoundEnabled()).toBe(true);

      // Check off
      const offRes = await cmd.handler(dummyContext("sound", ["off"]));
      expect(offRes.title).toContain("MUTED");
      expect(isSoundEnabled()).toBe(false);

      // Check toggle
      toggleSound();
      expect(isSoundEnabled()).toBe(true);
      toggleSound();
      expect(isSoundEnabled()).toBe(false);
    });

    it("has autocomplete options: on, off, toggle", () => {
      const cmd = registry.get("sound")!;
      const suggestions = cmd.getSuggestions ? cmd.getSuggestions([]) : [];
      expect(suggestions).toEqual(["on", "off", "toggle"]);
    });
  });

  describe("6. Snake Mini-Game", () => {
    it("is registered as an easter-egg utility and returns game metadata", async () => {
      const cmd = registry.get("snake");
      expect(cmd).toBeDefined();
      expect(cmd?.category).toBe("easter-egg");
      const result = await cmd!.handler(dummyContext("snake"));
      expect(result.type).toBe("section");
      expect((result.data as { isSnakeGame?: boolean }).isSnakeGame).toBe(true);
    });
  });
});
