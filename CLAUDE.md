# CLAUDE.md — Goose OS

## Project
**Goose OS** — AI Operating System control plane for Brady Irwin / Parcyl Capital.
Commercial real estate deal sourcing, agent orchestration, and knowledge management.

## Owner
Brady Irwin · Parcyl Capital · Non-coder. Every session must end with `HANDOFF.md` at repo root.

## Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3
- **UI**: Radix UI primitives (dialog, select, switch, slider)
- **Icons**: lucide-react
- **Language**: TypeScript
- **Deploy**: Netlify (auto-deploy from `main` branch)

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

## API
- **Backend**: FastAPI at `localhost:4001` — NOT YET BUILT
- **Mock data**: All in `src/lib/mock-data.ts`
- **Session 2 objective**: Wire FastAPI backend, replace mock data with real endpoints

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
npm run dev        # localhost:3000
npm run build      # verify clean build
```

## Deployment
Push to `main` → Netlify auto-deploys.
Netlify plugin: `@netlify/plugin-nextjs`

## Session Protocol
Every session ends with:
1. `HANDOFF.md` written to `~/goose-os/HANDOFF.md`
2. Obsidian knowledge stub at `~/Documents/Parcyl_Obsidian/Parcyl/Knowledge/Architecture/goose-os-build-history.md`
3. Confirm `npm run build` passes clean

## Session History
- **Session 1** (2026-04-12): Full scaffold — 10 modules, design system, mock data, all config
- **Session 2** (TBD): Wire FastAPI backend, replace mock data
