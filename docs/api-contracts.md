# Goose OS — API Contracts (Session 2 Target)

Base URL: `http://localhost:4001`

## Deal Pipeline
- `GET /api/deals` → DealBrief[]
- `PATCH /api/deals/:id` → { status: 'pursue' | 'watch' | 'kill' }

## Agent Control
- `GET /api/agents` → Agent[]
- `POST /api/agents/:id/run` → { job_id: string }
- `POST /api/agents/:id/stop` → { ok: boolean }

## Knowledge Base
- `GET /api/vault/files` → KnowledgeFile[]
- `GET /api/vault/stats` → ChromaStats
- `POST /api/vault/sync` → { synced: number }

## Database
- `GET /api/db/tables` → DbTable[]
- `GET /api/db/distressed` → DistressedProperty[]
- `POST /api/db/query` → { rows: unknown[]; duration_ms: number }

## System Health
- `GET /api/health/services` → Service[]
- `GET /api/health/models` → ModelStatus[]
- `GET /api/health/crons` → CronJob[]
- `GET /api/health/resources` → ResourceStats

## Chat
- `POST /api/chat` → { messages: ChatMessage[]; model: string } → stream
