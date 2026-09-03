import { CommandDefinition, CommandResult } from "@/terminal/types";

const ENGINEERING_QUOTES = [
  {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
  {
    text: "Good software is built, not merely written.",
    author: "Engineering Maxim",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    text: "Debugging is twice as hard as writing the code in the first place.",
    author: "Brian W. Kernighan",
  },
  {
    text: "Premature optimization is the root of all evil.",
    author: "Donald Knuth",
  },
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
  },
  {
    text: "Clean engineering is about thoughtful tradeoffs, not arbitrary complexity.",
    author: "Systems Maxim",
  },
];

export const quoteCommand: CommandDefinition = {
  name: "quote",
  aliases: [],
  description: "Display a curated software engineering maxim or observation",
  usage: "quote",
  category: "easter-egg",
  handler: (): CommandResult => {
    const randomIndex = Math.floor(Math.random() * ENGINEERING_QUOTES.length);
    const selected = ENGINEERING_QUOTES[randomIndex];

    return {
      id: `quote-${Date.now()}`,
      command: "quote",
      timestamp: Date.now(),
      type: "section",
      title: "SYSTEM OBSERVATION",
      text: `"${selected.text}"\n\n— ${selected.author}`,
      actions: [
        { label: "[ ANOTHER QUOTE ]", command: "quote" },
        { label: "[ ABOUT ]", command: "about" },
      ],
    };
  },
};
