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
      className={cn(
        "w-full min-h-[100dvh] flex flex-col items-center justify-center p-0 sm:p-6 md:p-8 lg:p-10 bg-[#080808]",
        className
      )}
    >
      {/* Terminal Window Container - Compact Command Center Proportions */}
      <div className="w-full max-w-[94vw] sm:max-w-[86vw] lg:max-w-5xl xl:max-w-[1240px] h-[100dvh] sm:h-[78vh] min-h-[520px] max-h-[760px] flex flex-col bg-[#0D0D0D] border border-[#242424] sm:rounded-md shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-200">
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
