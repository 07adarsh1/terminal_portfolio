# ADARSH / TERMINAL — Product Requirements Document

**Version:** 1.0

## Product Vision
Don’t show the portfolio. Let people explore it.

ADARSH / TERMINAL is an interactive developer portfolio where the terminal is the identity, navigation system, and storytelling mechanism.

## Goals
- Make Adarsh immediately understandable to recruiters.
- Make projects the strongest evidence of engineering ability.
- Give developers a deeper interactive experience.
- Keep the experience fast, accessible, responsive, and production-ready.

## Target Users
1. Recruiters and hiring managers
2. Engineers and developers
3. Friends and visitors

## Core Experience
The terminal is the primary interface. Visitors type commands and receive portfolio content.

Primary commands:
- `help`
- `about`
- `projects`
- `project <name>`
- `skills`
- `experience`
- `education`
- `achievements`
- `certifications`
- `resume`
- `github`
- `contact`
- `clear`

Secondary commands:
- `whoami`
- `pwd`
- `ls`
- `neofetch`
- `history`
- `date`
- `echo`
- `man`

## Recruiter Fast Path
A recruiter should be able to understand:
- who Adarsh is
- education
- skills
- best projects
- resume
- contact

within approximately 30 seconds / 3 interactions.

## Featured Projects
- SkillSnap — AI Resume Analyzer & Job Matcher
- Velora — Full-Stack E-Commerce Platform
- SoulNest — AI-Powered Mental Wellness Platform

## Design Direction
Modern premium terminal, not a Matrix/hacker cliché.

Avoid:
- green-on-black cliché
- excessive glow
- CRT overload
- 3D
- particles
- excessive gradients
- animation for decoration alone

Core visual identity:
- near-black background
- off-white text
- lime accent
- JetBrains Mono
- Inter
- fine borders
- ASCII separators
- block cursor

## Boot
Maximum approximately 2 seconds and skippable.

Reduced-motion users should see the terminal immediately.

## GitHub
Optional live GitHub integration with cache/static fallback.

Suggested commands:
- `github`
- `github --all`
- `github --recent`
- `github --search <query>`

## Accessibility
- Keyboard navigation
- Visible focus
- Screen-reader-friendly terminal input/output
- Reduced motion
- Touch-friendly mobile controls
- Browser zoom support

## Performance
Prioritize:
1. Initial render
2. Input responsiveness
3. Navigation
4. Project content
5. Decorative effects

## Security
The terminal is simulated. Never execute real shell commands.

## Architecture
Data-driven portfolio content, typed command registry, parser, resolver, command handlers, reusable React components, optional GitHub service.

## North Star
“Does this make the visitor understand Adarsh better, or merely make the website look cooler?”

## V1 Definition
V1 includes:
- terminal shell
- boot sequence
- parser
- command registry
- command history
- autocomplete
- project case studies
- skills
- education
- achievements
- certifications
- resume
- GitHub
- contact
- neofetch
- man
- errors
- command search
- mobile support
- accessibility
- SEO
- performance
