# ADARSH / TERMINAL

> An interactive developer portfolio and simulated terminal environment built with **Next.js 16 (Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

![OpenGraph Preview](public/og-image.png)

---

## Overview

**ADARSH / TERMINAL** is a developer portfolio designed around two distinct experiences:
1. **Executive Landing Page**: A fast, scannable briefing for recruiters and hiring managers with one-click access to projects, resume, technical skills, and contact links.
2. **Interactive Command Center**: A fully functional browser terminal with keyboard navigation, tab completion, command history, custom theme engine, Web Audio mechanical feedback, and interactive modules.

---

## ✨ Features

- **Command Architecture**: Modular command parser with argument tokenization, flag resolution, and fuzzy autocomplete (`Tab`).
- **Dynamic Theme Engine**: 5 developer-curated themes (`default`, `dracula`, `catppuccin`, `nord`, `amber`) powered by CSS custom properties and persistent across reloads.
- **Web Audio Synthesis**: Low-latency mechanical keyclicks and command execution tones synthesized purely with the Web Audio API (zero audio asset dependencies, opt-in via `sound on`).
- **Interactive Modules**:
  - `snake`: Playable ASCII arcade snake mini-game with real-time directional head orientation and persistent high scores.
  - `msg`: Interactive direct dispatch messaging utility.
  - `quote`: Software engineering observations and maxims.
  - `neofetch` & `whoami`: System and environment telemetry.
- **Project Case Studies**: Dedicated routes (`/projects/[slug]`) with deep architectural breakdowns, metrics, security highlights, and live links.
- **Full Keyboard Accessibility**: ARIA live regions, `Ctrl + K` / `Cmd + K` command palette, arrow-key history traversal, and responsive mobile touch pad controls.
- **Zero-Dep Clean Code**: 100% type-safe with strict TypeScript, tested with Vitest, and linted with ESLint.

---

## 💻 Available Commands

| Command | Description |
| :--- | :--- |
| `help` | Display list of all available commands and shortcuts |
| `about` | Overview of background, education, and engineering philosophy |
| `projects` | List engineering projects with stack, metrics, and case study links |
| `project <slug>` | Deep-dive into a specific project (e.g. `project skillsnap`) |
| `skills` | Core engineering competencies grouped by domain |
| `experience` | Work history and engineering roles |
| `education` | Academic credentials, coursework, and honors |
| `certifications` | Professional certifications and credentials |
| `achievements` | Hackathon awards and competitive engineering milestones |
| `contact` | Direct communication channels and social links |
| `resume` | View or download official PDF resume |
| `github` | Live GitHub profile telemetry and repository stats |
| `theme [name]` | Switch theme palette (`default`, `dracula`, `catppuccin`, `nord`, `amber`) |
| `sound [on\|off]` | Toggle tactile Web Audio mechanical feedback |
| `snake` | Launch the ASCII terminal snake mini-game |
| `quote` | Print a curated software engineering maxim |
| `msg <text>` | Draft a direct email message to Adarsh |
| `clear` | Clear terminal output viewport |

---

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm, pnpm, or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/07adarsh1/adarsh-terminal.git

# Enter project directory
cd adarsh-terminal

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to explore the portfolio.

---

## 🧪 Testing & Validation

```bash
# Run unit test suite
npm run test

# Check TypeScript types
npx tsc --noEmit

# Run ESLint
npm run lint

# Build production bundle
npm run build
```

---

## 👤 Author

**Adarsh Singh**
- Website: [adarshsingh.dev](https://github.com/07adarsh1)
- GitHub: [@07adarsh1](https://github.com/07adarsh1)
- LinkedIn: [in/adarshsingh77](https://linkedin.com/in/adarshsingh77)
- Email: [adarshsingh011a@gmail.com](mailto:adarshsingh011a@gmail.com)

---

## 📄 License

MIT © [Adarsh Singh](https://github.com/07adarsh1)
