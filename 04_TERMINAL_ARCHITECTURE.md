# ADARSH / TERMINAL — Terminal Architecture

**Version:** 1.0

## 1. Command Pipeline

```text
input normalizer
→ tokenizer
→ command resolver
→ argument parser
→ command handler
→ CommandResult
→ renderer
→ new prompt
```

## 2. Command Registry
Use one registry as the single source of truth.

Each command contains:
- name
- aliases
- description
- usage
- arguments
- flags
- handler
- autocomplete provider
- category

## 3. Categories
- profile
- work
- connect
- system
- utility

## 4. Required Commands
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

Aliases:
- `proj`
- `cv`
- `gh`
- `edu`
- `exp`
- `ach`
- `cls`

## 5. Parser Requirements
Support:
- case-insensitivity
- whitespace normalization
- quoted arguments
- flags
- multiple arguments where defined

## 6. Result Model
Use typed results:
- text
- section
- project-list
- project-detail
- skills
- timeline
- link
- table
- system
- error
- loading
- modal
- clear

## 7. Autocomplete
Prioritize:
1. exact match
2. prefix match
3. word match
4. fuzzy match

Suggest up to 3–5 results.

## 8. History
ArrowUp/ArrowDown navigate session history.
Optional sessionStorage persistence.

## 9. Project Resolution
Resolve by:
- id
- slug
- name
- alias

## 10. Skill Resolution
`skills <query>` can find a skill and show related projects.

## 11. Search
Optional global search should index:
- commands
- project names
- project descriptions
- skills
- technologies
- certifications
- achievements

## 12. Browser State
Project views should support shareable URLs such as:
`/projects/skillsnap`

## 13. GitHub Service
Architecture:
`live → cache → static fallback`

UI must not directly call GitHub.

## 14. Security
The terminal is simulated.
Never execute terminal input through OS shell APIs.
Never pass user input to shell/database/filesystem execution.

## 15. Rendering
Map typed results to dedicated renderers instead of a giant conditional component.

## 16. Testing
Test:
- parser
- resolver
- aliases
- autocomplete
- history
- navigation
- GitHub fallback
- accessibility
