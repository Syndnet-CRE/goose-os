# CLAUDE.md — Goose OS

## Project
**Goose OS** — AI Operating System control plane for Brady Irwin / Parcyl / Syndnet-CRE.
Commercial real estate deal sourcing, agent orchestration, and knowledge management.

## Owner
Brady Irwin · Non-coder. Every session must end with `HANDOFF.md` at repo root.

## Repo & Deploy
- **GitHub**: https://github.com/Syndnet-CRE/goose-os.git — always push here
- **Netlify**: https://goose-os.netlify.app — auto-deploys from `main` branch

## Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3
- **UI**: Radix UI primitives (dialog, select, switch, slider)
- **Icons**: lucide-react
- **Language**: TypeScript
- **Deploy**: Netlify (`@netlify/plugin-nextjs`)

## Design System: Parcyl Editorial — LOCKED
DO NOT change fonts, colors, or spacing system. These are locked.

**Colors:**
- `--cream: #F5F3EF` — page background
- `--dark: #1A1A18` — primary text
- `--teal: #1D6B5A` — primary accent, CTAs
- `--teal-soft: #A8C5B9` — secondary teal
- `--muted: #6B6B63` — secondary text
- `--border: #E0DDD7` — borders, dividers
- `--blue: #3B6FD4` — info
- `--purple: #7C5CBF` — content/creative
- `--orange: #C97B2E` — priority/warning
- `--urgent: #C0392B` — urgent deals, errors

**Fonts:**
- Playfair Display 700/800 — headings, large numbers
- DM Sans 300/400/500/600 — body, UI
- JetBrains Mono 400/500 — code, schedules, timestamps

## Logo
- File: `public/goose-logo.png` — teal goose, transparent background
- Sidebar: `width: 101px`, `flexShrink: 0`, left side of header block
- Wordmark: "GOOSE OS" — Playfair Display 700 italic, `var(--dark)`, both words, baseline-aligned to bottom of header block, 15px above border

## API
- **Backend**: FastAPI at `localhost:4001` — NOT YET BUILT
- **Mock data**: All in `src/lib/mock-data.ts`
- **Session 2 objective**: Build FastAPI backend, replace mock data with real endpoints

## Modules & Routes
| Module | Route | Description |
|--------|-------|-------------|
| Deal Pipeline | `/deal-pipeline` | Scout briefs, scoring, Pursue/Watch/Kill |
| Agent Control | `/agent-control` | 8 AI agents, run/stop/spawn, cron |
| Knowledge Base | `/knowledge-base` | Obsidian vault, ChromaDB status |
| Research | `/research` | Topic queue, Goose instances |
| Database | `/database` | SQLite explorer, distressed properties |
| Communications | `/communications` | Email draft queue, approval workflow |
| Content | `/content` | Beehiiv content pipeline |
| Calendar | `/calendar` | Month view, meeting requests |
| System Health | `/system` | Services, models, cron jobs, resources |
| Chat | `/chat` | LLM chat, local + cloud models |

## File Conventions
- Page files: minimal — just `<Shell><Module /></Shell>`
- Module logic: all in `src/components/modules/`
- Mock data: `src/lib/mock-data.ts` — replace with API calls in Session 2
- Types: `src/lib/types.ts`

## Development
```bash
npm install
npm run dev -- --port 4000   # localhost:4000 (port 3000 is taken by Parcyl)
npm run build                 # verify clean build
```

## Deployment
Push to `main` → Netlify auto-deploys to https://goose-os.netlify.app

## Session Protocol
Every session ends with:
1. `HANDOFF.md` written to `~/goose-os/HANDOFF.md`
2. Obsidian knowledge stub at `~/Documents/Parcyl_Obsidian/Parcyl/Knowledge/Architecture/goose-os-build-history.md`
3. Confirm `npm run build` passes clean

## Session History
- **Session 1** (2026-04-12): Full scaffold — 10 modules, design system, mock data, Netlify config
- **Session 1.5** (2026-04-12): Logo polish — goose-logo.png in sidebar, Playfair Display wordmark, removed "AI Control Plane" subtext
- **Session 1.6–1.9** (2026-04-12): Logo sizing and wordmark refinements — full-width image, flex row layout, GOOSE/OS italic dark, bottom-aligned 15px above border
- **Session 2** (TBD): Wire FastAPI backend, replace mock data
