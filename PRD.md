# Goose OS — Product Requirements Document

## Overview
Goose OS is a local AI operating system control plane for Brady Irwin / Parcyl / Syndnet-CRE. It provides a unified dashboard to orchestrate AI agents, manage a commercial real estate deal pipeline, maintain a knowledge base, and monitor system health. The frontend runs on Netlify; the backend runs locally on Brady's Mac Mini M4.

- **GitHub**: https://github.com/Syndnet-CRE/goose-os.git
- **Live**: https://goose-os.netlify.app

## Problem Statement
Managing a commercial real estate deal sourcing operation requires coordinating multiple AI agents, a large property database, outreach communications, research files, and calendar — all currently disconnected. Goose OS unifies these into a single, fast, editorial-quality interface.

## Current Status
- **Frontend**: Complete — all 10 modules live at https://goose-os.netlify.app
- **Backend**: Not yet built — all data from `src/lib/mock-data.ts`
- **Logo**: Installed — `public/goose-logo.png`, teal goose in sidebar header
- **Next milestone**: Session 2 — FastAPI backend at `localhost:4001`

---

## 10 Modules

### 1. Deal Pipeline `/deal-pipeline` — UI Complete (mock data)
- 20 scout briefs per batch, scored 1–16
- 3 tiers: Urgent (12+), Priority (8–11), Surface (5–7)
- Pursue / Watch / Kill action buttons per deal
- Threshold controls, batch cap, Telegram gate
- Asset classes: self-storage, multifamily, gas-station, truck-stop, land

### 2. Agent Control `/agent-control` — UI Complete (mock data)
- 8 AI agents: Hunter, Enricher, Comp Engine, DD Runner, Briefer, Research Agent, Morning Brief, Email Agent
- Run/Stop/Spawn controls per agent
- Run history, config editor, sandbox toggle
- Cron schedule display and edit

### 3. Knowledge Base `/knowledge-base` — UI Complete (mock data)
- Obsidian vault browser (30 files, 7 folders)
- ChromaDB sync status (2,000+ chunks)
- Daily intake tracker
- Drag-and-drop file ingestion
- Full-text search

### 4. Research `/research` — UI Complete (mock data)
- Topic queue with status (queued/running/complete/failed)
- Multi-instance Goose spawn (local gemma3:4b or cloud Claude Sonnet)
- Completed research file output list

### 5. Database `/database` — UI Complete (mock data)
- 14-table SQLite explorer with row counts (444K+ properties)
- Top distressed properties ranked by score
- SQL query interface (mock response)
- Snapshot age indicator

### 6. Communications `/communications` — UI Complete (mock data)
- Agent-written email draft queue
- Approve / Edit / Discard per draft
- Sent email log
- Daily send limit control

### 7. Content `/content` — UI Complete (mock data)
- Research-to-newsletter pipeline
- Status: draft → staged → published
- Platform: Beehiiv
- Approve / Edit actions

### 8. Calendar `/calendar` — UI Complete (mock data)
- Month view grid (current month)
- 7-day event list
- Meeting request approval (Accept / Decline)
- Create event form

### 9. System Health `/system` — UI Complete (mock data)
- 6 services: FastAPI, ChromaDB, Ollama, Frontend, PostgreSQL, Telegram
- 3 model status: gemma3:4b, Claude Sonnet, nomic-embed-text
- 6 cron jobs with toggle and Run Now
- CPU / RAM / Disk resource bars

### 10. Chat `/chat` — UI Complete (mock data)
- Full-height chat interface
- Model switcher: Local (gemma3:4b via Ollama) | Cloud (Claude Sonnet via OpenRouter)
- Context indicator (vault chunks, last sync)
- Mock 3-message history showing system context

---

## Tech Stack

### Session 1 (Complete)
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3 + Radix UI primitives
- lucide-react icons
- Mock data (`src/lib/mock-data.ts`)
- Netlify deploy config + `@netlify/plugin-nextjs`

### Missing Stack (Session 2+)
1. FastAPI backend (localhost:4001)
2. SQLite + Attom data layer (`~/local-ai-os/data/snapshot.db`)
3. ChromaDB vector store (localhost:8000)
4. Ollama local inference (localhost:11434)
5. OpenRouter API (cloud models)
6. Telegram Bot API
7. Obsidian vault sync (`~/Documents/Parcyl_Obsidian/Parcyl/`)
8. PropStream / Attom API integration
9. Beehiiv API

---

## Build Phases

### Phase 1 — Frontend Scaffold (Session 1) ✅
- Complete Next.js app with all 10 modules
- Parcyl Editorial design system locked
- Mock data for all modules
- Netlify deploy live at https://goose-os.netlify.app

### Phase 1.5 — Logo & Polish (Sessions 1.5–1.9) ✅
- `public/goose-logo.png` installed in sidebar
- Playfair Display italic wordmark, bottom-aligned
- Google Fonts import in globals.css

### Phase 2 — Backend Wiring (Session 2)
- FastAPI backend at localhost:4001
- Replace all mock data with live API calls
- ChromaDB integration
- Ollama + OpenRouter chat inference
- Telegram webhook

### Phase 3 — Automation (Session 3+)
- Cron job automation for all 8 agents
- Real deal scoring pipeline
- PropStream / Attom data pulls
- Beehiiv publishing workflow

---

## Design Constraints
- Parcyl Editorial design system is locked — never deviate
- No chart libraries (recharts, chart.js) — CSS-only visualizations
- No framer-motion — CSS transitions only
- Brady is a non-coder — every session ends with HANDOFF.md
