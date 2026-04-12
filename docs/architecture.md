# Goose OS — Architecture

## Overview
Goose OS is a Next.js 14 frontend connected to a FastAPI backend. The frontend runs on Netlify; the backend runs locally on Brady's machine (or a VPS in production).

## Components
- **Frontend**: Next.js 14, Tailwind, Radix UI → Netlify
- **Backend**: FastAPI (localhost:4001) → Session 2
- **Vector DB**: ChromaDB (localhost:8000) for Obsidian vault
- **Local LLM**: Ollama (localhost:11434) running gemma3:4b
- **Cloud LLM**: Claude Sonnet via OpenRouter API
- **Data**: SQLite with Attom data (~444K properties, 1.5M transactions)
- **Vault**: Obsidian markdown files (~30 files, growing)

## Data Flow
1. Hunter agent pulls distressed property leads from Attom/PropStream API
2. Enricher adds ownership, sales, permit, zoning data
3. Comp Engine runs CMA against sales_transactions table
4. Briefer writes scout brief markdown files to Obsidian vault
5. ChromaDB indexes all vault files for RAG context
6. Frontend reads data from FastAPI endpoints
7. Chat uses ChromaDB context + Ollama or OpenRouter for inference
8. Telegram notifies Brady of urgent deals
