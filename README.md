# Goose OS

Goose OS is a local AI operating system control plane for commercial real estate deal sourcing and agent orchestration. It provides a unified dashboard to manage deal pipelines, AI agents, a knowledge base, research queue, database, communications, content, calendar, system health, and an LLM chat interface — built for Brady Irwin / Parcyl / Syndnet-CRE.

**Live**: https://goose-os.netlify.app
**GitHub**: https://github.com/Syndnet-CRE/goose-os.git

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (port 4000 — port 3000 is used by Parcyl)
npm run dev -- --port 4000
# → http://localhost:4000

# Verify production build
npm run build
```

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:4001
NEXT_PUBLIC_APP_NAME=Goose OS
```

---

## Modules

| Route | Module | Status |
|-------|--------|--------|
| `/deal-pipeline` | Deal Pipeline — 20 scout briefs, Pursue/Watch/Kill | UI Complete |
| `/agent-control` | Agent Control — 8 AI agents, run/stop/spawn | UI Complete |
| `/knowledge-base` | Knowledge Base — Obsidian vault + ChromaDB | UI Complete |
| `/research` | Research — Topic queue + Goose instances | UI Complete |
| `/database` | Database — SQLite explorer + distressed properties | UI Complete |
| `/communications` | Communications — Email draft approval queue | UI Complete |
| `/content` | Content — Beehiiv newsletter pipeline | UI Complete |
| `/calendar` | Calendar — Month view + meeting requests | UI Complete |
| `/system` | System Health — Services, models, cron jobs | UI Complete |
| `/chat` | Chat — Local (gemma3:4b) + Cloud (Claude Sonnet) | UI Complete |

All modules use mock data from `src/lib/mock-data.ts`. Real data wired in Session 2.

---

## API Backend

The FastAPI backend (`localhost:4001`) is **not yet built**. Session 2 objective: build backend, replace mock data with live endpoints.

See `docs/api-contracts.md` for full endpoint spec.

---

## Design System

**Parcyl Editorial — do not modify fonts or colors.**
- Fonts: Playfair Display, DM Sans, JetBrains Mono (loaded via Google Fonts in `globals.css`)
- Colors: cream `#F5F3EF`, teal `#1D6B5A`, dark `#1A1A18`
- Full token set in `src/app/globals.css`

---

## Deploy

Push to `main` → Netlify auto-deploys to https://goose-os.netlify.app
Config in `netlify.toml`, plugin: `@netlify/plugin-nextjs`.
