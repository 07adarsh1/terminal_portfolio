import { CommandDefinition, CommandResult } from "@/terminal/types";

export const lsCommand: CommandDefinition = {
  name: "ls",
  aliases: [],
  description: "List items in current directory or available sections",
  usage: "ls",
  category: "utility",
  handler: (): CommandResult => {
    const items = [
      "drwxr-xr-x  projects/",
      "drwxr-xr-x  skills/",
      "-rw-r--r--  about.txt",
      "-rw-r--r--  education.md",
      "-rw-r--r--  experience.log",
      "-rw-r--r--  achievements.txt",
      "-rw-r--r--  certifications.json",
      "-rwxr-xr-x  resume.pdf",
      "-rw-r--r--  contact.vcf",
    ];

    return {
      id: `ls-${Date.now()}`,
      command: "ls",
      timestamp: Date.now(),
      type: "text",
      title: "DIRECTORY LISTING // ~/portfolio",
      text: items.join("\n"),
      actions: [
        { label: "[ PROJECTS ]", command: "projects" },
        { label: "[ SKILLS ]", command: "skills" },
        { label: "[ ABOUT ]", command: "about" },
        { label: "[ RESUME ]", command: "resume" },
      ],
    };
  },
};
