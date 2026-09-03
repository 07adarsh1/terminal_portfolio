import React from "react";
import { AutocompleteSuggestion } from "@/terminal/autocomplete";
import { cn } from "@/lib/utils";

interface AutocompleteProps {
  suggestions: AutocompleteSuggestion[];
  selectedIndex: number;
  onSelect: (suggestion: AutocompleteSuggestion) => void;
  className?: string;
}

export const Autocomplete: React.FC<AutocompleteProps> = ({
  suggestions,
  selectedIndex,
  onSelect,
  className,
}) => {
  if (suggestions.length === 0) return null;

  return (
    <div
      role="listbox"
      aria-label="Command suggestions"
      className={cn(
        "absolute left-0 bottom-full mb-1 w-full max-w-md bg-[#0D0D0D] border border-[#242424] rounded-sm shadow-xl p-1 font-mono text-xs z-30",
        className
      )}
    >
      <div className="text-[10px] text-[#666666] px-2 py-0.5 border-b border-[#242424]/40 flex justify-between">
        <span>SUGGESTIONS</span>
        <span>TAB or CLICK to complete</span>
      </div>
      <div className="flex flex-col gap-0.5 mt-1">
        {suggestions.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={`${item.value}-${idx}`}
              role="option"
              aria-selected={isSelected}
              type="button"
              onClick={() => onSelect(item)}
              className={cn(
                "w-full text-left px-2.5 py-2 sm:py-1 rounded-sm flex items-center justify-between min-h-[44px] sm:min-h-[28px] transition-colors cursor-pointer",
                isSelected
                  ? "bg-[#C8FF00] text-[#080808] font-bold"
                  : "text-[#F2F2F2] hover:bg-[#121212] hover:text-[#C8FF00]"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-[11px] opacity-75">›</span>
                <span className="font-semibold">{item.display}</span>
              </div>
              {item.description && (
                <span
                  className={cn(
                    "text-[10px] ml-2 truncate max-w-[140px]",
                    isSelected ? "text-[#080808]/80" : "text-[#666666]"
                  )}
                >
                  {item.description}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
