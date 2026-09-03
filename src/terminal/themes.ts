export type ThemeName = "default" | "dracula" | "catppuccin" | "nord" | "amber";

export interface ThemeDefinition {
  name: ThemeName;
  label: string;
  description: string;
  colors: {
    bgBase: string;
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    borderSubtle: string;
    borderFocus: string;
    accent: string;
  };
}

export const THEMES: Record<ThemeName, ThemeDefinition> = {
  default: {
    name: "default",
    label: "Adarsh Default (Lime & Dark)",
    description: "Signature high-contrast dark palette with vibrant lime accent",
    colors: {
      bgBase: "#080808",
      bgSurface: "#0D0D0D",
      bgElevated: "#121212",
      textPrimary: "#F2F2F2",
      textSecondary: "#A1A1A1",
      textMuted: "#666666",
      borderSubtle: "#242424",
      borderFocus: "#383838",
      accent: "#C8FF00",
    },
  },
  dracula: {
    name: "dracula",
    label: "Dracula",
    description: "Classic vampire dark theme with neon green & soft purple",
    colors: {
      bgBase: "#1E1F29",
      bgSurface: "#282A36",
      bgElevated: "#343746",
      textPrimary: "#F8F8F2",
      textSecondary: "#BD93F9",
      textMuted: "#6272A4",
      borderSubtle: "#44475A",
      borderFocus: "#6272A4",
      accent: "#50FA7B",
    },
  },
  catppuccin: {
    name: "catppuccin",
    label: "Catppuccin Mocha",
    description: "Soothing pastel palette with mint accent and deep mocha surface",
    colors: {
      bgBase: "#181825",
      bgSurface: "#1E1E2E",
      bgElevated: "#313244",
      textPrimary: "#CDD6F4",
      textSecondary: "#BAC2DE",
      textMuted: "#6C7086",
      borderSubtle: "#313244",
      borderFocus: "#45475A",
      accent: "#A6E3A1",
    },
  },
  nord: {
    name: "nord",
    label: "Nord Arctic",
    description: "Arctic, north-bluish clean color palette with frost accents",
    colors: {
      bgBase: "#242933",
      bgSurface: "#2E3440",
      bgElevated: "#3B4252",
      textPrimary: "#ECEFF4",
      textSecondary: "#D8DEE9",
      textMuted: "#616E88",
      borderSubtle: "#434C5E",
      borderFocus: "#4C566A",
      accent: "#88C0D0",
    },
  },
  amber: {
    name: "amber",
    label: "Amber CRT",
    description: "Vintage retro amber phosphor terminal display aesthetic",
    colors: {
      bgBase: "#0B0800",
      bgSurface: "#140E00",
      bgElevated: "#1F1700",
      textPrimary: "#FFB000",
      textSecondary: "#D49200",
      textMuted: "#805800",
      borderSubtle: "#2E1F00",
      borderFocus: "#4D3400",
      accent: "#FFB000",
    },
  },
};

const THEME_STORAGE_KEY = "adarsh_terminal_theme";

export function getStoredTheme(): ThemeName {
  if (typeof window === "undefined") return "default";
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && stored in THEMES) {
      return stored as ThemeName;
    }
  } catch {
    // localStorage not accessible
  }
  return "default";
}

export function setStoredTheme(theme: ThemeName): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    window.dispatchEvent(new CustomEvent("terminal-theme-change", { detail: theme }));
  } catch {
    // ignore
  }
}
