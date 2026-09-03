# ADARSH / TERMINAL — Component Architecture

**Version:** 1.0

## 1. Stack
- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React

## 2. Folder Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/[slug]/page.tsx
├── components/
│   ├── terminal/
│   ├── projects/
│   ├── profile/
│   ├── system/
│   └── shared/
├── terminal/
├── commands/
├── data/
├── services/github/
├── hooks/
├── lib/
└── types/
```

## 3. Terminal Components

```text
components/terminal/
├── TerminalShell.tsx
├── TerminalHeader.tsx
├── TerminalViewport.tsx
├── TerminalOutput.tsx
├── TerminalPrompt.tsx
├── CommandInput.tsx
├── Autocomplete.tsx
├── CommandPalette.tsx
├── QuickCommands.tsx
└── TerminalStatus.tsx
```

## 4. Project Components

```text
components/projects/
├── ProjectList.tsx
├── ProjectCard.tsx
├── ProjectDetail.tsx
├── ProjectMetrics.tsx
├── ProjectStack.tsx
└── ProjectActions.tsx
```

## 5. Profile Components
- AboutView
- SkillsView
- EducationView
- ExperienceView
- AchievementsView
- CertificationsView

## 6. System Components
- NeofetchView
- ManPageView
- SystemMessage

## 7. Shared Components
- ExternalLink
- SectionHeader
- StatusBadge
- Metric
- Divider

## 8. Terminal Engine
```text
terminal/
├── registry.ts
├── parser.ts
├── resolver.ts
├── autocomplete.ts
├── fuzzyMatch.ts
├── history.ts
├── types.ts
└── constants.ts
```

## 9. Commands
Create one module per major command.

## 10. Data
Keep portfolio information in:
- profile.ts
- projects.ts
- skills.ts
- experience.ts
- education.ts
- achievements.ts
- certifications.ts
- social.ts
- commands.ts

## 11. Services
GitHub integration lives in:
```text
services/github/
├── client.ts
├── types.ts
├── normalize.ts
└── cache.ts
```

## 12. Hooks
- useTerminal
- useCommandHistory
- useAutocomplete
- useCommandPalette
- useReducedMotion

## 13. Responsibilities
TerminalShell composes the interface.
Command engine decides what happens.
Components decide how results look.
Data files contain portfolio facts.
Services handle external data.

## 14. Rules
Avoid:
- giant components
- duplicate navigation logic
- duplicated project content
- unnecessary client components
- secrets in frontend code

## 15. Shared Data
Terminal project details and `/projects/[slug]` must use the same project data source.
