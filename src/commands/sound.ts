import { CommandDefinition, CommandResult } from "@/terminal/types";
import {
  isSoundEnabled,
  setSoundEnabled,
  toggleSound,
  playExecutionTone,
} from "@/terminal/audio";

export const soundCommand: CommandDefinition = {
  name: "sound",
  aliases: [],
  description: "Configure simulated mechanical audio feedback (muted by default)",
  usage: "sound [on | off | toggle]",
  category: "system",
  handler: ({ args }): CommandResult => {
    const current = isSoundEnabled();

    if (args.length === 0) {
      return {
        id: `sound-${Date.now()}`,
        command: "sound",
        timestamp: Date.now(),
        type: "section",
        title: "AUDIO FEEDBACK SETTINGS",
        text: `Audio Status: ${current ? "ENABLED (ON)" : "MUTED (OFF)"}\n\nFeatures:\n• Tactile mechanical switch click on keypress\n• Subtle confirmation tone on command completion\n• Pure Web Audio synthesis (zero network audio files)\n\nUsage: sound [on | off | toggle]`,
        actions: [
          {
            label: current ? "[ MUTE SOUND ]" : "[ ACTIVATE SOUND ]",
            command: current ? "sound off" : "sound on",
          },
        ],
      };
    }

    const sub = args[0].toLowerCase();

    if (sub === "on") {
      setSoundEnabled(true);
      playExecutionTone();
      return {
        id: `sound-${Date.now()}`,
        command: "sound on",
        timestamp: Date.now(),
        type: "section",
        title: "AUDIO ACTIVATED",
        text: "Mechanical switch audio feedback is now ENABLED.\nAudio is synthesized client-side via Web Audio API.",
        actions: [{ label: "[ MUTE ]", command: "sound off" }],
      };
    }

    if (sub === "off") {
      setSoundEnabled(false);
      return {
        id: `sound-${Date.now()}`,
        command: "sound off",
        timestamp: Date.now(),
        type: "section",
        title: "AUDIO MUTED",
        text: "Audio feedback is now MUTED (OFF).",
        actions: [{ label: "[ ENABLE ]", command: "sound on" }],
      };
    }

    if (sub === "toggle") {
      const next = toggleSound();
      if (next) playExecutionTone();
      return {
        id: `sound-${Date.now()}`,
        command: "sound toggle",
        timestamp: Date.now(),
        type: "section",
        title: `AUDIO ${next ? "ENABLED" : "MUTED"}`,
        text: `Sound feedback is now ${next ? "ON" : "OFF"}.`,
        actions: [
          {
            label: next ? "[ MUTE ]" : "[ ACTIVATE ]",
            command: next ? "sound off" : "sound on",
          },
        ],
      };
    }

    return {
      id: `sound-${Date.now()}`,
      command: `sound ${args[0]}`,
      timestamp: Date.now(),
      type: "error",
      title: "INVALID SOUND OPTION",
      text: `Unknown option "${args[0]}".\n\nValid options: on, off, toggle.`,
      actions: [
        { label: "[ SOUND ON ]", command: "sound on" },
        { label: "[ SOUND OFF ]", command: "sound off" },
      ],
      isError: true,
    };
  },
  getSuggestions: () => ["on", "off", "toggle"],
};
