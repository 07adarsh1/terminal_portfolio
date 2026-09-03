import { registry } from "@/terminal/registry";
import { helpCommand } from "./help";
import { aboutCommand } from "./about";
import { projectsCommand } from "./projects";
import { projectCommand } from "./project";
import { skillsCommand } from "./skills";
import { experienceCommand } from "./experience";
import { educationCommand } from "./education";
import { achievementsCommand } from "./achievements";
import { certificationsCommand } from "./certifications";
import { resumeCommand } from "./resume";
import { githubCommand } from "./github";
import { contactCommand } from "./contact";
import { clearCommand } from "./clear";
import { whoamiCommand } from "./whoami";
import { pwdCommand } from "./pwd";
import { lsCommand } from "./ls";
import { neofetchCommand } from "./neofetch";
import { historyCommand } from "./history";
import { dateCommand } from "./date";
import { echoCommand } from "./echo";
import { manCommand } from "./man";
import { themeCommand } from "./theme";
import { sudoCommand } from "./sudo";
import { quoteCommand } from "./quote";
import { msgCommand } from "./msg";
import { soundCommand } from "./sound";
import { snakeCommand } from "./snake";

let initialized = false;

export function registerAllCommands(): void {
  if (initialized) return;

  registry.register(helpCommand);
  registry.register(aboutCommand);
  registry.register(projectsCommand);
  registry.register(projectCommand);
  registry.register(skillsCommand);
  registry.register(experienceCommand);
  registry.register(educationCommand);
  registry.register(achievementsCommand);
  registry.register(certificationsCommand);
  registry.register(resumeCommand);
  registry.register(githubCommand);
  registry.register(contactCommand);
  registry.register(clearCommand);
  registry.register(whoamiCommand);
  registry.register(pwdCommand);
  registry.register(lsCommand);
  registry.register(neofetchCommand);
  registry.register(historyCommand);
  registry.register(dateCommand);
  registry.register(echoCommand);
  registry.register(manCommand);
  registry.register(themeCommand);
  registry.register(sudoCommand);
  registry.register(quoteCommand);
  registry.register(msgCommand);
  registry.register(soundCommand);
  registry.register(snakeCommand);

  initialized = true;
}

// Auto-register on import
registerAllCommands();
