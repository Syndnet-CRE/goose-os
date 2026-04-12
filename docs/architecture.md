# Goose OS — Architecture

## Overview
Goose OS is a Next.js 14 frontend connected to a FastAPI backend. The frontend is deployed to Netlify; the backend runs locally on Brady's Mac Mini M4.

## Components

### Frontend
- **Framework**: Next.js 14, Tailwind CSS, Radix UI
- **Port**: 4000 (local dev) — `npm run dev -- --port 4000`
- **Deploy**: Netlify → https://goose-os.netlify.app
- **Data**: Mock data from `src/lib/mock-data.ts` (Session 2: replace with API calls)

### Backend (NOT YET BUILT — Session 2)
- **Framework**: FastAPI (Python)
- **Port**: 4001 — `uvicorn main:app --reload --port 4001`
- **Location**: `~/goose-os-api/` on Mac Mini M4
- **API client**: `src/lib/api.ts` → `src/hooks/useApi.ts`

### Database
- **Engine**: SQLite
- **Path**: `~/local-ai-os/data/snapshot.db`
- **Size**: ~8.7M rows, 14 tables
- **Source**: Attom data — 444K+ distressed properties

### Knowledge Base
- **Vault**: Obsidian markdown at `~/Documents/Parcyl_Obsidian/Parcyl/`
- **Vector DB**: ChromaDB at `localhost:8000`, 2,000+ indexed chunks
- **Embed model**: nomic-embed-text via Ollama

### AI Agents
- **Location**: `~/local-ai-os/agents/`
- `hunter.py` — pulls distressed property leads from Attom/PropStream
- `enricher.py` — adds ownership, sales, permit, zoning data *(pending)*
- `comp_engine.py` — runs CMA against sales_transactions table *(pending)*
- `dd_runner.py` — due diligence runner *(pending)*
- `briefer.py` — writes scout brief markdown to Obsidian vault *(pending)*

### Cron
- `deal_pipeline_controller.py` — scans for new leads every 15 minutes

### LLM
- **Local**: Ollama at `localhost:11434` — gemma3:4b
- **Cloud**: Claude Sonnet via OpenRouter API

### Notifications
- **Telegram Bot API** — urgent deal alerts to Brady

## Data Flow
1. Hunter agent pulls distressed leads from Attom/PropStream
2. Enricher adds ownership, sales, permit, zoning data
3. Comp Engine runs CMA against `sales_transactions` table
4. Briefer writes scout brief markdown to Obsidian vault
5. ChromaDB indexes vault files for RAG context
6. Frontend reads data from FastAPI endpoints at `localhost:4001`
7. Chat uses ChromaDB context + Ollama or OpenRouter for inference
8. Telegram notifies Brady of urgent deals (score 12+)
