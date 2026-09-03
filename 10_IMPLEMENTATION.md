# ADARSH / TERMINAL — Implementation Specification

**Version:** 1.0

## 1. Objective
Build ADARSH / TERMINAL as a production-ready personal portfolio where the terminal is the primary interaction model.

## 2. Stack
- Next.js
- TypeScript
- React
- Tailwind CSS
- Motion
- Lucide React
- Vercel-ready deployment

## 3. Initialization
Use:
```bash
npx create-next-app@latest adarsh-terminal
```

Choose:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- src directory: Yes
- App Router: Yes
- Turbopack: Yes
- import alias: `@/*`

Install:
```bash
npm install motion lucide-react
```

## 4. Folder Structure
```text
public/
  resume.pdf
  favicon.svg
  og-image.png

src/
  app/
    layout.tsx
    page.tsx
    globals.css
    loading.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
    projects/[slug]/page.tsx

  components/
    terminal/
    projects/
    profile/
    system/
    shared/

  commands/
  terminal/
  data/
  services/github/
  hooks/
  lib/
  types/

tests/
.env.example
README.md
```

## 5. Components
Terminal:
- TerminalShell
- TerminalHeader
- TerminalViewport
- TerminalOutput
- TerminalPrompt
- CommandInput
- Autocomplete
- CommandPalette
- QuickCommands
- TerminalStatus

Projects:
- ProjectList
- ProjectCard
- ProjectDetail
- ProjectMetrics
- ProjectStack
- ProjectActions

Profile:
- AboutView
- SkillsView
- EducationView
- ExperienceView
- AchievementsView
- CertificationsView

System:
- NeofetchView
- ManPageView
- SystemMessage

Shared:
- ExternalLink
- SectionHeader
- StatusBadge
- Metric
- Divider

## 6. Terminal Engine
Create:
```text
terminal/
  registry.ts
  parser.ts
  resolver.ts
  autocomplete.ts
  fuzzyMatch.ts
  history.ts
  types.ts
  constants.ts
```

Pipeline:
`input → parse → resolve → handler → result → render`

## 7. Commands
Create one module per major command:
- help
- about
- projects
- project
- skills
- experience
- education
- achievements
- certifications
- resume
- github
- contact
- clear
- whoami
- pwd
- ls
- neofetch
- history
- date
- echo
- man

## 8. Data
Create:
- profile.ts
- projects.ts
- skills.ts
- experience.ts
- education.ts
- achievements.ts
- certifications.ts
- social.ts
- commands.ts

No portfolio facts should be duplicated in UI components.

## 9. Types
Create typed models for:
- profile
- project
- skill
- terminal
- command
- GitHub

Avoid `any`.

## 10. Profile Data
Use verified portfolio information:
- Adarsh Singh
- 07adarsh1
- B.Tech CSE
- SRM Institute of Science and Technology
- 2023–2027
- CGPA 9.6/10
- Software Engineering | Web | AI

## 11. Project Data
Implement SkillSnap, Velora, and SoulNest using the content specification.

## 12. Experience
If no verified professional experience exists:
```ts
export const experience = []
```
Render a clear empty state. Never fabricate.

## 13. Social
Centralize:
- GitHub
- LinkedIn
- email

## 14. Command Registry
Single source of truth for names, aliases, descriptions, usage, handlers, and autocomplete.

## 15. Parser
Support:
- case-insensitivity
- whitespace normalization
- quoted arguments
- flags
- argument validation

## 16. Resolver
Resolve names and aliases.
Unknown commands return actionable errors.

## 17. Autocomplete
Support command/project/skill/flag completion.
Use exact → prefix → word → fuzzy priority.

## 18. History
ArrowUp/ArrowDown.
Optional sessionStorage.

## 19. Terminal State
`useTerminal` manages:
- input
- output
- execution
- history
- clear
- loading
- navigation

Do not mix rendering logic into the command engine.

## 20. Project Routes
Create:
- `/projects/skillsnap`
- `/projects/velora`
- `/projects/soulnest`

Use the same project data as the terminal.

## 21. Metadata
Use `generateMetadata()` for project-specific metadata.

## 22. Resume
Put the approved resume at:
`public/resume.pdf`
Expose view/download actions.

## 23. GitHub
Create:
```text
services/github/
  client.ts
  types.ts
  normalize.ts
  cache.ts
```

Never let UI components call GitHub directly.

## 24. GitHub Strategy
Use resilient:
`live → cache → static fallback`

GitHub must not block initial rendering.

## 25. Security
Never use shell execution based on terminal input.
Do not expose secrets.
Sanitize untrusted external content.

## 26. CSS
Implement design tokens from `03_DESIGN_SYSTEM.md`.

Core colors:
- background `#080808`
- surface `#0D0D0D`
- elevated `#121212`
- text `#F2F2F2`
- secondary `#A1A1A1`
- muted `#666666`
- border `#242424`
- accent `#C8FF00`

## 27. Motion
Implement reusable variants from `06_ANIMATION_SYSTEM.md`.
Motion must never block typing.

## 28. Boot
Approximately 1–2 seconds.
Skippable.
No replay on internal navigation.
Reduced-motion users skip animation.

## 29. Responsive
Implement desktop/tablet/mobile rules from `08_RESPONSIVE.md`.
Use `100dvh` where appropriate.
Support safe areas.
Maintain touch targets.

## 30. SEO
Implement:
- metadata
- canonical
- Open Graph
- Twitter/X card
- favicon
- robots
- sitemap
- structured data where appropriate

## 31. Accessibility
Implement:
- semantic HTML
- keyboard interaction
- visible focus
- accessible input
- dynamic output semantics
- reduced motion
- meaningful link names

## 32. Error States
Support:
- command not found
- project not found
- missing argument
- unknown option
- GitHub unavailable
- 404

## 33. Testing
Create tests for:
- parser
- resolver
- aliases
- autocomplete
- history
- command handlers
- project lookup
- navigation
- GitHub fallback
- accessibility

## 34. Edge Cases
Test:
- empty input
- whitespace
- uppercase
- unknown commands
- unknown projects
- quoted args
- unknown flags
- long input
- special characters
- rapid typing
- rapid Enter presses

## 35. Build Checks
Run:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

Add a test command after choosing a test framework.

## 36. Deployment
Recommended:
`GitHub → Vercel → production domain`

Configure environment variables only when necessary.

## 37. README
Document:
- concept
- architecture
- commands
- local development
- deployment

## 38. Implementation Order
1. initialize project
2. design tokens
3. data models
4. portfolio data
5. terminal types
6. command registry
7. parser
8. resolver
9. history
10. autocomplete
11. terminal state
12. terminal UI
13. result rendering
14. projects
15. routes
16. profile
17. GitHub
18. command palette
19. boot
20. responsive
21. animations
22. SEO
23. accessibility
24. testing
25. performance
26. deployment

## 39. AI Coding Tool Rules
Implement the specification exactly.
Do not redesign the product.
Do not invent portfolio information.
Do not replace terminal UX with a conventional portfolio.
Do not add unnecessary libraries.
Do not add effects unless specified.
Do not execute real shell commands.
Do not create fake metrics.
Do not fabricate experience.
Use placeholders for genuinely missing information.
Keep components small.
Keep content data-driven.
Run lint/typecheck/build.

## 40. Final Definition of Done
Product:
- terminal is primary interface
- recruiter path is obvious
- developer exploration is rewarding

Content:
- all claims verified
- projects accurate
- skills accurate
- education accurate
- achievements/certifications accurate

Terminal:
- parser
- registry
- resolver
- history
- autocomplete
- commands
- errors
- clear

Projects:
- SkillSnap
- Velora
- SoulNest
- deep links
- live/source links

GitHub:
- isolated service
- cache/fallback
- graceful failure

Design:
- premium terminal
- no hacker cliché
- design tokens implemented

Motion:
- boot
- subtle transitions
- reduced motion

Responsive:
- desktop
- tablet
- mobile
- 320px
- no horizontal overflow

Accessibility:
- keyboard
- focus
- screen reader semantics
- reduced motion
- zoom
- touch targets

SEO:
- metadata
- sitemap
- robots
- project metadata
- structured data review

Performance:
- fast initial load
- optimized images/fonts
- small client bundle
- efficient API use
- no major layout shifts

Security:
- no shell execution
- no secrets
- safe rendering
- no injection paths

Quality:
- TypeScript passes
- ESLint passes
- tests pass
- production build passes
