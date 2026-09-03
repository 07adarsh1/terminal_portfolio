"use client";

import React, { useRef, useEffect, useCallback } from "react";
import { TerminalPrompt } from "./TerminalPrompt";
import { Autocomplete } from "./Autocomplete";
import { useAutocomplete } from "@/hooks/useAutocomplete";
import { CommandHistory } from "@/terminal/history";
import { AutocompleteSuggestion } from "@/terminal/autocomplete";
import { playKeyClick } from "@/terminal/audio";
import { cn } from "@/lib/utils";

interface CommandInputProps {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (command: string) => void;
  history: CommandHistory;
  isExecuting?: boolean;
  className?: string;
}

export const CommandInput: React.FC<CommandInputProps> = ({
  input,
  setInput,
  onSubmit,
  history,
  isExecuting = false,
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    suggestions,
    selectedIndex,
    selectNext,
    selectPrev,
    resetSelection,
    getSelected,
  } = useAutocomplete(input);

  // Keep input focused automatically
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSelectSuggestion = useCallback(
    (suggestion: AutocompleteSuggestion) => {
      setInput(suggestion.value);
      resetSelection();
      inputRef.current?.focus();
    },
    [setInput, resetSelection]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Autocomplete navigation with ArrowDown/ArrowUp when suggestions are active
    if (suggestions.length > 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      // If user holds shift or we navigate suggestions:
      // When suggestions are showing, Tab cycles or Arrow keys can navigate
    }

    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length > 0) {
        const sel = getSelected();
        if (sel) {
          handleSelectSuggestion(sel);
        }
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (suggestions.length > 0 && selectedIndex > -1) {
        selectPrev();
      } else {
        const prevCmd = history.navigateUp(input);
        setInput(prevCmd);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (suggestions.length > 0 && selectedIndex > -1) {
        selectNext();
      } else {
        const nextCmd = history.navigateDown();
        setInput(nextCmd);
      }
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (isExecuting) return;

      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSelectSuggestion(suggestions[selectedIndex]);
      } else {
        resetSelection();
        onSubmit(input);
      }
      return;
    }

    if (e.key === "Escape") {
      resetSelection();
      return;
    }

    // Reset autocomplete selection index when typing regular characters
    resetSelection();
  };

  return (
    <div
      className={cn(
        "relative flex items-center gap-2 px-3 sm:px-4 py-2 bg-[#080808] border-t border-[#242424] font-mono",
        className
      )}
      onClick={() => inputRef.current?.focus()}
    >
      <TerminalPrompt />

      <div className="relative flex-grow flex items-center">
        {/* Autocomplete Popup */}
        <Autocomplete
          suggestions={suggestions}
          selectedIndex={selectedIndex}
          onSelect={handleSelectSuggestion}
        />

        {/* Real Accessible Input */}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            playKeyClick();
            setInput(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          disabled={isExecuting}
          className="w-full bg-transparent text-xs sm:text-sm text-[#F2F2F2] focus:outline-none placeholder:text-[#666666] font-mono tracking-wide selection:bg-[#C8FF00] selection:text-[#080808]"
          placeholder={isExecuting ? "Executing..." : "Type help, projects, skills, resume..."}
        />

        {/* Visual Blinking Cursor */}
        {!isExecuting && (
          <span
            aria-hidden="true"
            className="text-[#C8FF00] font-bold text-xs sm:text-sm animate-cursor-blink select-none ml-0.5"
          >
            █
          </span>
        )}
      </div>
    </div>
  );
};
