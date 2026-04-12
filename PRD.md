# Goose OS — Product Requirements Document

## Overview
Goose OS is a local AI operating system control plane for Brady Irwin / Parcyl Capital. It provides a unified dashboard to orchestrate AI agents, manage a commercial real estate deal pipeline, maintain a knowledge base, and monitor system health. It runs locally on Brady's machine and deploys to Netlify for remote access.

## Problem Statement
Managing a commercial real estate deal sourcing operation requires coordinating multiple AI agents, a large property database, outreach communications, research files, and calendar — all currently disconnected. Goose OS unifies these into a single, fast, editorial-quality interface.

---

## 10 Modules

### 1. Deal Pipeline `/deal-pipeline`
- 20 scout briefs per batch, scored 1–16
- 3 tiers: Urgent (12+), Priority (8–11), Surface (5–7)
- Pursue / Watch / Kill action buttons per deal
- Threshold controls, batch cap, Telegram gate
- Asset classes: self-storage, multifamily, gas-station, truck-stop, land

### 2. Agent Control `/agent-control`
- 8 AI agents: Hunter, Enricher, Comp Engine, DD Runner, Briefer, Research Agent, Morning Brief, Email Agent
- Run/Stop/Spawn controls per agent
- Run history, config editor, sandbox toggle
- Cron schedule display and edit

### 3. Knowledge Base `/knowledge-base`
- Obsidian vault browser (30 files, 7 folders)
- ChromaDB sync status (48,231 chunks)
- Daily intake tracker
- Drag-and-drop file ingestion
- Full-text search

### 4. Research `/research`
- Topic queue with status (queued/running/complete/failed)
- Multi-instance Goose spawn (local gemma3:4b or cloud Claude Sonnet)
- Completed research file output list

### 5. Database `/database`
- 14-table SQLite explorer with row counts (444K+ properties)
- Top distressed properties ranked by score
- SQL query interface (mock response in Session 1)
- Snapshot age indicator

### 6. Communications `/communications`
- Agent-written email draft queue
- Approve / Edit / Discard per draft
- Sent email log
- Daily send limit control

### 7. Content `/content`
- Research-to-newsletter pipeline
- Status: draft → staged → published
- Platform: Beehiiv
- Approve / Edit actions

### 8. Calendar `/calendar`
- Month view grid (current month)
- 7-day event list
- Meeting request approval (Accept / Decline)
- Create event form

### 9. System Health `/system`
- 6 services: FastAPI, ChromaDB, Ollama, Frontend, PostgreSQL, Telegram
- 3 model status: gemma3:4b, Claude Sonnet, nomic-embed-text
- 6 cron jobs with toggle and Run Now
- CPU / RAM / Disk resource bars

### 10. Chat `/chat`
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
- Mock data (src/lib/mock-data.ts)
- Netlify deploy config

### Missing Stack (Session 2+)
1. FastAPI backend (localhost:4001)
2. SQLite + Attom data layer
3. ChromaDB vector store
4. Ollama local inference
5. OpenRouter API (cloud models)
6. Telegram Bot API
7. Obsidian vault sync
8. PropStream / Attom API integration
9. Beehiiv API

---

## Build Phases

### Phase 1 — Frontend Scaffold (Session 1) ✅
- Complete Next.js app with all 10 modules
- Parcyl Editorial design system locked
- Mock data for all modules
- Netlify deploy ready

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

## Success Metrics
- `npm run build` passes clean ✅
- All 10 nav items navigate to correct module ✅
- Deal Pipeline shows 20 mock scout briefs ✅
- System Health shows 6 services + 6 cron jobs ✅
- App loads in < 2s on localhost ✅
- Netlify deploy succeeds from main branch

---

## Design Constraints
- Parcyl Editorial design system is locked — never deviate
- No chart libraries (recharts, chart.js) — CSS-only visualizations
- No framer-motion — CSS transitions only
- Brady is a non-coder — every session ends with HANDOFF.md
