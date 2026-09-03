"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LandingPage } from "@/components/landing/LandingPage";
import { TerminalShell } from "@/components/terminal/TerminalShell";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Home() {
  const [mode, setMode] = useState<"landing" | "terminal">("landing");
  const [isInitialized, setIsInitialized] = useState(false);
  const reducedMotion = useReducedMotion();

  // Check initial URL hash / query on mount
  useEffect(() => {
    const checkModeFromUrl = () => {
      const hash = window.location.hash;
      const searchParams = new URLSearchParams(window.location.search);

      if (
        hash === "#terminal" ||
        searchParams.get("mode") === "terminal" ||
        searchParams.get("terminal") === "true"
      ) {
        setMode("terminal");
      } else {
        setMode("landing");
      }
      setIsInitialized(true);
    };

    checkModeFromUrl();

    window.addEventListener("popstate", checkModeFromUrl);
    window.addEventListener("hashchange", checkModeFromUrl);
    return () => {
      window.removeEventListener("popstate", checkModeFromUrl);
      window.removeEventListener("hashchange", checkModeFromUrl);
    };
  }, []);

  const handleEnterTerminal = useCallback(() => {
    setMode("terminal");
    window.history.pushState({ mode: "terminal" }, "", "#terminal");
  }, []);

  const handleExitToLanding = useCallback(() => {
    setMode("landing");
    window.history.pushState({ mode: "landing" }, "", window.location.pathname);
  }, []);

  // Avoid flash before checking hash
  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center font-mono text-xs text-[#C8FF00]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C8FF00] animate-ping" />
          <span>SYSTEM INITIALIZING...</span>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {mode === "landing" ? (
        <motion.div
          key="landing-view"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={
            reducedMotion
              ? undefined
              : {
                  opacity: 0,
                  scale: 0.98,
                  y: -6,
                  transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                }
          }
          className="w-full min-h-screen"
        >
          <LandingPage onEnterTerminal={handleEnterTerminal} />
        </motion.div>
      ) : (
        <motion.div
          key="terminal-view"
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.98,
                  y: 12,
                  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            reducedMotion
              ? undefined
              : {
                  opacity: 0,
                  scale: 0.99,
                  y: -8,
                  transition: { duration: 0.2 },
                }
          }
          className="w-full min-h-screen"
        >
          <TerminalShell onExitToLanding={handleExitToLanding} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
