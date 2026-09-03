import { CommandDefinition, CommandResult } from "@/terminal/types";
import { social } from "@/data/social";

export const contactCommand: CommandDefinition = {
  name: "contact",
  aliases: [],
  description: "Get direct contact channels (email, LinkedIn, GitHub)",
  usage: "contact",
  category: "connect",
  handler: (): CommandResult => {
    return {
      id: `contact-${Date.now()}`,
      command: "contact",
      timestamp: Date.now(),
      type: "link",
      title: "DIRECT CONTACT & NETWORKS",
      data: social,
      actions: [
        {
          label: "[ SEND EMAIL ↗ ]",
          url: `mailto:${social.email}`,
          isExternal: true,
        },
        {
          label: "[ LINKEDIN ↗ ]",
          url: social.linkedin,
          isExternal: true,
        },
        {
          label: "[ GITHUB ↗ ]",
          url: social.github,
          isExternal: true,
        },
      ],
    };
  },
};
