"use client";

import { useSyncExternalStore } from "react";
import { THEMES, ThemeName, ThemeDefinition, getStoredTheme } from "@/terminal/themes";

function subscribeToTheme(callback: () => void) {
  window.addEventListener("terminal-theme-change", callback);
  return () => window.removeEventListener("terminal-theme-change", callback);
}

export function useTerminalTheme() {
  const themeName = useSyncExternalStore<ThemeName>(
    subscribeToTheme,
    () => getStoredTheme(),
    () => "default"
  );

  const currentTheme: ThemeDefinition = THEMES[themeName] || THEMES.default;

  const styleVariables: React.CSSProperties = {
    // Override CSS variables locally for the terminal container
    ["--bg-base" as string]: currentTheme.colors.bgBase,
    ["--bg-surface" as string]: currentTheme.colors.bgSurface,
    ["--bg-elevated" as string]: currentTheme.colors.bgElevated,
    ["--text-primary" as string]: currentTheme.colors.textPrimary,
    ["--text-secondary" as string]: currentTheme.colors.textSecondary,
    ["--text-muted" as string]: currentTheme.colors.textMuted,
    ["--border-subtle" as string]: currentTheme.colors.borderSubtle,
    ["--border-focus" as string]: currentTheme.colors.borderFocus,
    ["--accent-lime" as string]: currentTheme.colors.accent,
  };

  return {
    themeName,
    currentTheme,
    styleVariables,
  };
}
