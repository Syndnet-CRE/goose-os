# Goose OS

Goose OS is a local AI operating system control plane for commercial real estate deal sourcing and agent orchestration. It provides a unified dashboard to manage deal pipelines, AI agents, a knowledge base, research queue, database, communications, content, calendar, system health, and an LLM chat interface — all in a single fast web app.

Built for Brady Irwin / Parcyl Capital.

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Verify production build
npm run build
```

---

## Project Structure

```
src/
├── app/               # Next.js App Router pages (10 module routes)
├── components/
│   ├── layout/        # Shell, Sidebar, TopBar
│   ├── modules/       # 10 feature components
│   └── ui/            # Badge, Button, Card, StatCell, SectionLabel
├── lib/
│   ├── types.ts       # TypeScript types
│   ├── mock-data.ts   # All mock data (replace with API in Session 2)
│   └── api.ts         # API client (FastAPI at localhost:4001)
└── hooks/
    └── useApi.ts      # Data fetching hook
```

---

## Modules

| Route | Module |
|-------|--------|
| `/` | Dashboard |
| `/deal-pipeline` | Deal Pipeline — 20 scout briefs, Pursue/Watch/Kill |
| `/agent-control` | Agent Control — 8 AI agents |
| `/knowledge-base` | Knowledge Base — Obsidian vault + ChromaDB |
| `/research` | Research — Topic queue + Goose instances |
| `/database` | Database — SQLite explorer + distressed properties |
| `/communications` | Communications — Email draft approval queue |
| `/content` | Content — Beehiiv newsletter pipeline |
| `/calendar` | Calendar — Month view + meeting requests |
| `/system` | System Health — Services, models, cron jobs |
| `/chat` | Chat — Local (gemma3:4b) + Cloud (Claude Sonnet) |

---

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```
NEXT_PUBLIC_API_URL=http://localhost:4001
NEXT_PUBLIC_APP_NAME=Goose OS
```

---

## Netlify Deployment

1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Plugin: `@netlify/plugin-nextjs` (configured in `netlify.toml`)

Auto-deploys on push to `main`.

---

## API Backend

The FastAPI backend (localhost:4001) is **not yet built**. All data currently comes from `src/lib/mock-data.ts`.

**Session 2 objective**: Build FastAPI backend, replace mock data with live endpoints.

---

## Design System

Parcyl Editorial — locked. Do not modify.
- Fonts: Playfair Display, DM Sans, JetBrains Mono
- Primary: `#1D6B5A` (teal), `#F5F3EF` (cream)
- See `src/app/globals.css` for full token set
