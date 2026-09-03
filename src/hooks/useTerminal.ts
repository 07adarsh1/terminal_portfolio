"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { CommandResult } from "@/terminal/types";
import { parseCommand } from "@/terminal/parser";
import { resolveCommand } from "@/terminal/resolver";
import { useCommandHistory } from "./useCommandHistory";
import { registerAllCommands } from "@/commands";
import { playExecutionTone } from "@/terminal/audio";

export function useTerminal() {
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<CommandResult[]>([]);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [bootComplete, setBootComplete] = useState<boolean>(false);
  const history = useCommandHistory();

  const executeRef = useRef<((cmd: string) => Promise<void>) | null>(null);

  // Ensure commands are registered
  useEffect(() => {
    registerAllCommands();
  }, []);

  const clearOutput = useCallback(() => {
    setOutput([]);
  }, []);

  const executeCommand = useCallback(
    async (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) {
        return;
      }

      history.push(trimmed);
      setInput("");
      setIsExecuting(true);

      const parsed = parseCommand(trimmed);

      // Handle clear immediately
      if (parsed.name === "clear" || parsed.name === "cls") {
        clearOutput();
        setIsExecuting(false);
        return;
      }

      const { definition, errorResult } = resolveCommand(parsed);

      if (errorResult) {
        setOutput((prev) => [...prev, errorResult]);
        setIsExecuting(false);
        return;
      }

      if (definition) {
        try {
          const result = await definition.handler({
            command: definition.name,
            args: parsed.args,
            flags: parsed.flags,
            raw: trimmed,
            execute: async (cmd: string) => {
              if (executeRef.current) {
                await executeRef.current(cmd);
              }
            },
            clear: clearOutput,
            history: history.getAll(),
          });

          if (result && result.type !== "clear") {
            setOutput((prev) => [...prev, result]);
          }
        } catch (err: unknown) {
          const errorMessage =
            err instanceof Error ? err.message : "An unexpected execution error occurred";
          setOutput((prev) => [
            ...prev,
            {
              id: `err-${Date.now()}`,
              command: trimmed,
              timestamp: Date.now(),
              type: "error",
              title: "Execution Error",
              text: errorMessage,
              isError: true,
            },
          ]);
        }
      }

      playExecutionTone();
      setIsExecuting(false);
    },
    [history, clearOutput]
  );

  useEffect(() => {
    executeRef.current = executeCommand;
  }, [executeCommand]);

  return {
    input,
    setInput,
    output,
    setOutput,
    isExecuting,
    executeCommand,
    clearOutput,
    history,
    bootComplete,
    setBootComplete,
  };
}
