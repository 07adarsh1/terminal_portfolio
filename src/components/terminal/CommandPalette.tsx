"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, X, Terminal, ArrowRight } from "lucide-react";
import { commandDocs } from "@/data/commands";
import { cn } from "@/lib/utils";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCommand: (command: string) => void;
}

const CommandPaletteModal: React.FC<{
  onClose: () => void;
  onSelectCommand: (command: string) => void;
}> = ({ onClose, onSelectCommand }) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = commandDocs.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase()) ||
      c.aliases.some((a) => a.toLowerCase().includes(query.toLowerCase()))
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev <= 0 ? filtered.length - 1 : prev - 1) : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        onSelectCommand(filtered[selectedIndex].name);
        onClose();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 bg-[#080808]/80 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0D0D0D] border border-[#242424] rounded-sm shadow-2xl font-mono overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center gap-2 px-3 py-3 border-b border-[#242424]">
          <Search className="w-4 h-4 text-[#A1A1A1]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search keywords..."
            aria-label="Search available commands"
            className="w-full bg-transparent text-sm text-[#F2F2F2] placeholder:text-[#666666] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="text-[#A1A1A1] hover:text-[#F2F2F2] p-1 rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[340px] overflow-y-auto p-1.5 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-xs text-[#666666]">
              No commands matched &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    onSelectCommand(item.name);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-sm flex items-center justify-between min-h-[44px] transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#C8FF00] text-[#080808]"
                      : "text-[#F2F2F2] hover:bg-[#121212]"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Terminal
                      className={cn(
                        "w-3.5 h-3.5",
                        isSelected ? "text-[#080808]" : "text-[#C8FF00]"
                      )}
                    />
                    <div>
                      <div className="text-xs font-bold tracking-wide flex items-center gap-2">
                        <span>{item.name}</span>
                        {item.aliases.length > 0 && (
                          <span
                            className={cn(
                              "text-[10px] font-normal",
                              isSelected ? "text-[#080808]/70" : "text-[#666666]"
                            )}
                          >
                            ({item.aliases.join(", ")})
                          </span>
                        )}
                      </div>
                      <div
                        className={cn(
                          "text-[11px] line-clamp-1",
                          isSelected ? "text-[#080808]/80" : "text-[#A1A1A1]"
                        )}
                      >
                        {item.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-[10px] uppercase px-1.5 py-0.5 rounded-xs border",
                        isSelected
                          ? "border-[#080808]/30 bg-[#080808]/10 text-[#080808]"
                          : "border-[#242424] text-[#666666]"
                      )}
                    >
                      {item.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-3 py-2 bg-[#080808] border-t border-[#242424] text-[10px] text-[#666666] flex justify-between">
          <span>Navigate: ↑ ↓</span>
          <span>Execute: Enter</span>
          <span>Close: Esc</span>
        </div>
      </div>
    </div>
  );
};

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectCommand,
}) => {
  if (!isOpen) return null;

  return (
    <CommandPaletteModal
      key="palette-modal"
      onClose={onClose}
      onSelectCommand={onSelectCommand}
    />
  );
};
