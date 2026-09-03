# ADARSH / TERMINAL — UI/UX Specification

**Version:** 1.0

## 1. Primary Interface
The terminal is the primary navigation and storytelling interface.

The website should feel like a real interactive developer environment rather than a portfolio wrapped in terminal styling.

## 2. Initial Screen
Display:
- ADARSH / TERMINAL identity
- concise boot sequence
- system-ready state
- terminal prompt
- optional quick commands

Suggested welcome:
`SYSTEM ONLINE`
`Welcome, Adarsh.`
`Type help to explore.`

## 3. Terminal Window
Structure:
- Terminal header
- Scrollable output viewport
- Prompt/input area

Header can show:
`ADARSH / TERMINAL`
`ONLINE`

## 4. Prompt
Desktop:
`adarsh@portfolio:~$`

Mobile may simplify to:
`$`

Use a visible block cursor:
`█`

## 5. Quick Commands
Recommended:
- ABOUT
- PROJECTS
- SKILLS
- RESUME
- CONTACT

These execute the same commands as typed input.

## 6. Command Output
Every command should produce compact, scannable output:
- heading
- separator
- content
- metadata
- actions where applicable

## 7. Projects
`projects` lists featured projects.

`project <name>` opens a detailed case study containing:
- overview
- capabilities
- stack
- metrics
- architecture/security/testing where applicable
- live/source actions

## 8. Skills
`skills` displays grouped skills.

`skills <query>` filters or relates a skill to projects.

## 9. Education / Experience / Achievements / Certifications
Each has a dedicated command and concise terminal output.

Do not fabricate experience.

## 10. Resume
`resume` must expose a direct view/download action.

## 11. GitHub
`github` shows profile/repository information.
Optional:
- recent repositories
- all repositories
- repository search

## 12. Contact
`contact` exposes:
- email
- GitHub
- LinkedIn

## 13. Autocomplete
Support:
- commands
- aliases
- projects
- skills
- flags

Use 3–5 suggestions.

## 14. Command Palette
Support Ctrl/Cmd + K on desktop.
Mobile gets a visible trigger.

## 15. Errors
Examples:
`command not found: xyz`
`project not found: abc`
`missing argument: project name`

Errors should always provide a useful next action.

## 16. Navigation
Support:
- browser back/forward
- direct project routes
- deep links
- refresh

Do not replay the boot on every navigation.

## 17. Responsive
Desktop:
- rich information density
- optional two-column project details

Tablet:
- compact single-column-first layout

Mobile:
- terminal-first
- touch-friendly controls
- sticky/easy-to-reach input
- stacked project details

## 18. Accessibility
- Real input element
- semantic landmarks
- visible focus
- keyboard support
- reduced motion
- meaningful screen-reader labels

## 19. Recruiter Journey
Recommended:
`about` → `projects` → `project <name>` → `resume` / `contact`

## 20. Developer Journey
Recommended:
`help` → `neofetch` → `projects` → `project velora` → `skills backend` → `github` → `man adarsh`

## 21. Anti-Patterns
Do not:
- replace terminal with a normal navbar
- overload the screen with effects
- make typing slow
- force users through animation
- hide resume/contact
- use terminal styling without actual terminal interaction
