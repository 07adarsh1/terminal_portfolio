"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  "Initializing ADARSH SYSTEM...",
  "Loading profile............. OK",
  "Loading projects........... OK",
  "Loading skills............. OK",
  "Loading experience......... OK",
  "SYSTEM ONLINE",
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  const handleSkip = useCallback(() => {
    sessionStorage.setItem("adarsh_boot_completed", "true");
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // If already booted in session or user prefers reduced motion, skip immediately
    if (sessionStorage.getItem("adarsh_boot_completed") === "true" || reducedMotion) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev + 1 >= BOOT_STEPS.length) {
          clearInterval(interval);
          setTimeout(() => {
            sessionStorage.setItem("adarsh_boot_completed", "true");
            onComplete();
          }, 300);
          return prev;
        }
        return prev + 1;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  // Keyboard skip
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleSkip]);

  return (
    <div
      role="status"
      aria-label="Terminal boot sequence"
      className="p-6 font-mono text-xs sm:text-sm text-[#A1A1A1] space-y-2 select-none"
    >
      {BOOT_STEPS.slice(0, currentStep + 1).map((line, idx) => {
        const isOnline = line.includes("SYSTEM ONLINE");
        return (
          <div
            key={idx}
            className={isOnline ? "text-[#C8FF00] font-bold pt-2 tracking-wider" : "text-[#F2F2F2]"}
          >
            {line}
          </div>
        );
      })}

      <div className="pt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={handleSkip}
          className="text-[11px] text-[#666666] hover:text-[#C8FF00] underline cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
        >
          [ PRESS ANY KEY OR CLICK TO SKIP BOOT ]
        </button>
      </div>
    </div>
  );
};
