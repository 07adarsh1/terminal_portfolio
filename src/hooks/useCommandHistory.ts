"use client";

import { useState } from "react";
import { CommandHistory } from "@/terminal/history";

export function useCommandHistory(): CommandHistory {
  const [history] = useState(() => new CommandHistory());
  return history;
}
