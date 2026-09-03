import { CommandCategory } from "@/terminal/types";

export interface CommandDoc {
  name: string;
  aliases: string[];
  description: string;
  usage: string;
  category: CommandCategory;
  examples?: string[];
}

export const commandDocs: CommandDoc[] = [
  // Profile Category
  {
    name: "about",
    aliases: [],
    description: "Display executive summary, background, and academic standing",
    usage: "about",
    category: "profile",
    examples: ["about"],
  },
  {
    name: "education",
    aliases: ["edu"],
    description: "View university degree, institution, period, and CGPA",
    usage: "education",
    category: "profile",
    examples: ["education", "edu"],
  },
  {
    name: "skills",
    aliases: [],
    description: "Display categorized technical competencies or filter by keyword",
    usage: "skills [category | keyword]",
    category: "profile",
    examples: ["skills", "skills react", "skills backend"],
  },
  {
    name: "experience",
    aliases: ["exp"],
    description: "Inspect professional software engineering experience",
    usage: "experience",
    category: "profile",
    examples: ["experience", "exp"],
  },
  {
    name: "achievements",
    aliases: ["ach"],
    description: "Review hackathons, algorithmic problem solving, and awards",
    usage: "achievements",
    category: "profile",
    examples: ["achievements", "ach"],
  },
  {
    name: "certifications",
    aliases: [],
    description: "View verified industry and academic certifications",
    usage: "certifications",
    category: "profile",
    examples: ["certifications"],
  },

  // Work Category
  {
    name: "projects",
    aliases: ["proj"],
    description: "List all featured engineering projects and case studies",
    usage: "projects",
    category: "work",
    examples: ["projects", "proj"],
  },
  {
    name: "project",
    aliases: [],
    description: "Open an in-depth case study for a specific project",
    usage: "project <name>",
    category: "work",
    examples: ["project skillsnap", "project velora", "project soulnest"],
  },
  {
    name: "resume",
    aliases: ["cv"],
    description: "View or download the official verified curriculum vitae",
    usage: "resume",
    category: "work",
    examples: ["resume", "cv"],
  },

  // Connect Category
  {
    name: "contact",
    aliases: [],
    description: "Get direct contact channels (email, LinkedIn, GitHub)",
    usage: "contact",
    category: "connect",
    examples: ["contact"],
  },
  {
    name: "github",
    aliases: ["gh"],
    description: "Explore GitHub profile, pinned repositories, and activity stats",
    usage: "github [--all | --recent | --search <query>]",
    category: "connect",
    examples: ["github", "github --recent", "github --search ai", "gh"],
  },

  // System Category
  {
    name: "help",
    aliases: ["?"],
    description: "List available commands with categories and usage info",
    usage: "help [command]",
    category: "system",
    examples: ["help", "help projects"],
  },
  {
    name: "clear",
    aliases: ["cls"],
    description: "Clear the terminal viewport history",
    usage: "clear",
    category: "system",
    examples: ["clear", "cls"],
  },
  {
    name: "neofetch",
    aliases: [],
    description: "Display portfolio system configuration and ASCII emblem",
    usage: "neofetch",
    category: "system",
    examples: ["neofetch"],
  },
  {
    name: "history",
    aliases: [],
    description: "Display recent session command history",
    usage: "history",
    category: "system",
    examples: ["history"],
  },
  {
    name: "man",
    aliases: [],
    description: "Display the manual reference page for any command",
    usage: "man <command>",
    category: "system",
    examples: ["man project", "man github"],
  },

  // Utility Category
  {
    name: "whoami",
    aliases: [],
    description: "Display current terminal user session identity",
    usage: "whoami",
    category: "utility",
    examples: ["whoami"],
  },
  {
    name: "pwd",
    aliases: [],
    description: "Print the current simulated virtual working directory",
    usage: "pwd",
    category: "utility",
    examples: ["pwd"],
  },
  {
    name: "ls",
    aliases: [],
    description: "List items in current directory or available sections",
    usage: "ls",
    category: "utility",
    examples: ["ls"],
  },
  {
    name: "date",
    aliases: [],
    description: "Display current system date and UTC time",
    usage: "date",
    category: "utility",
    examples: ["date"],
  },
  {
    name: "echo",
    aliases: [],
    description: "Print text arguments back to terminal output",
    usage: "echo <text>",
    category: "utility",
    examples: ["echo Hello world"],
  },
  {
    name: "theme",
    aliases: [],
    description: "Switch terminal color palette (default, dracula, catppuccin, nord, amber)",
    usage: "theme [name]",
    category: "system",
    examples: ["theme", "theme dracula", "theme default"],
  },
  {
    name: "sound",
    aliases: [],
    description: "Configure simulated mechanical audio feedback (muted by default)",
    usage: "sound [on | off | toggle]",
    category: "system",
    examples: ["sound", "sound on", "sound off"],
  },
  {
    name: "msg",
    aliases: ["message"],
    description: "Draft and dispatch a direct message or inquiry to Adarsh",
    usage: "msg [message text]",
    category: "connect",
    examples: ["msg", "msg Let's discuss an engineering role"],
  },
  {
    name: "sudo",
    aliases: [],
    description: "Simulate elevated privilege execution",
    usage: "sudo <command>",
    category: "easter-egg",
    examples: ["sudo rm -rf /"],
  },
  {
    name: "quote",
    aliases: [],
    description: "Display a curated software engineering maxim",
    usage: "quote",
    category: "easter-egg",
    examples: ["quote"],
  },
  {
    name: "snake",
    aliases: [],
    description: "Launch simulated ASCII terminal snake mini-game",
    usage: "snake",
    category: "easter-egg",
    examples: ["snake"],
  },
];
