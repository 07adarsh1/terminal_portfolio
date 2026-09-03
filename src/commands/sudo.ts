import { CommandDefinition, CommandResult } from "@/terminal/types";

export const sudoCommand: CommandDefinition = {
  name: "sudo",
  aliases: [],
  description: "Execute a command with simulated superuser privileges",
  usage: "sudo <command>",
  category: "easter-egg",
  handler: ({ args }): CommandResult => {
    const attempted = args.length > 0 ? args.join(" ") : "";
    const incidentMessage = attempted
      ? `Attempted: "${attempted}"\n`
      : "";

    return {
      id: `sudo-${Date.now()}`,
      command: `sudo ${attempted}`.trim(),
      timestamp: Date.now(),
      type: "error",
      title: "ACCESS DENIED — ROOT PRIVILEGES RESTRICTED",
      text: `${incidentMessage}[!] User "guest" is not in the sudoers file.\nThis incident has been logged and reported to SRM IST security.\n\nType 'help' for standard developer commands.`,
      actions: [
        { label: "[ HELP ]", command: "help" },
        { label: "[ WHOAMI ]", command: "whoami" },
      ],
      isError: true,
    };
  },
  getSuggestions: () => ["rm -rf /", "hire adarsh", "make sandwich"],
};
