"use client";

import React from "react";
import { TerminalHeader } from "./TerminalHeader";
import { QuickCommands } from "./QuickCommands";
import { TerminalViewport } from "./TerminalViewport";
import { CommandInput } from "./CommandInput";
import { TerminalStatus } from "./TerminalStatus";
import { BootSequence } from "./BootSequence";
import { CommandPalette } from "./CommandPalette";
import { useTerminal } from "@/hooks/useTerminal";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import { useTerminalTheme } from "@/hooks/useTerminalTheme";
import { cn } from "@/lib/utils";

interface TerminalShellProps {
  initialCommand?: string;
  onExitToLanding?: () => void;
  className?: string;
}

export const TerminalShell: React.FC<TerminalShellProps> = ({
  initialCommand,
  onExitToLanding,
  className,
}) => {
  const {
    input,
    setInput,
    output,
    isExecuting,
    executeCommand,
    history,
    bootComplete,
    setBootComplete,
  } = useTerminal();

  const palette = useCommandPalette();
  const { styleVariables, themeName } = useTerminalTheme();
  const hasRunInitialRef = React.useRef(false);

  // Auto-run initial command if passed (e.g. from deep link or button)
  React.useEffect(() => {
    if (bootComplete && initialCommand && !hasRunInitialRef.current) {
      hasRunInitialRef.current = true;
      executeCommand(initialCommand);
    }
  }, [bootComplete, initialCommand, executeCommand]);

  return (
    <main
      data-theme={themeName}
      style={styleVariables}
      className={cn(
        "w-full min-h-[100dvh] flex flex-col items-center justify-center p-0 sm:p-4 lg:p-6 bg-[#080808] transition-colors duration-200",
        className
      )}
    >
      {/* Terminal Window Container */}
      <div
        className="w-full max-w-6xl h-[100dvh] sm:h-[92dvh] flex flex-col bg-[#0D0D0D] border border-[#242424] sm:rounded-sm shadow-2xl overflow-hidden transition-colors duration-200"
      >
        {/* Window Header */}
        <TerminalHeader
          onOpenPalette={palette.open}
          onExitToLanding={onExitToLanding}
        />

        {/* Quick Commands Navigation Bar */}
        <QuickCommands onExecute={executeCommand} />

        {/* Main Viewport or Boot Sequence */}
        {!bootComplete ? (
          <div className="flex-1 overflow-y-auto">
            <BootSequence onComplete={() => setBootComplete(true)} />
          </div>
        ) : (
          <TerminalViewport results={output} onExecute={executeCommand} />
        )}

        {/* Command Input Area */}
        <CommandInput
          input={input}
          setInput={setInput}
          onSubmit={executeCommand}
          history={history}
          isExecuting={isExecuting || !bootComplete}
        />

        {/* Status Bar */}
        <TerminalStatus commandCount={output.length} />
      </div>

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={palette.isOpen}
        onClose={palette.close}
        onSelectCommand={executeCommand}
      />
    </main>
  );
};
