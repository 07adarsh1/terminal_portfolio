"use client";

import { useState, useMemo, useCallback } from "react";
import {
  getAutocompleteSuggestions,
  AutocompleteSuggestion,
} from "@/terminal/autocomplete";

export function useAutocomplete(input: string) {
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  const suggestions = useMemo(() => {
    return getAutocompleteSuggestions(input);
  }, [input]);

  const selectNext = useCallback(() => {
    if (suggestions.length === 0) return;
    setSelectedIndex((prev) => (prev + 1) % suggestions.length);
  }, [suggestions]);

  const selectPrev = useCallback(() => {
    if (suggestions.length === 0) return;
    setSelectedIndex((prev) =>
      prev <= 0 ? suggestions.length - 1 : prev - 1
    );
  }, [suggestions]);

  const resetSelection = useCallback(() => {
    setSelectedIndex(-1);
  }, []);

  const getSelected = useCallback((): AutocompleteSuggestion | null => {
    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      return suggestions[selectedIndex];
    }
    return suggestions[0] || null;
  }, [selectedIndex, suggestions]);

  return {
    suggestions,
    selectedIndex,
    setSelectedIndex,
    selectNext,
    selectPrev,
    resetSelection,
    getSelected,
  };
}
