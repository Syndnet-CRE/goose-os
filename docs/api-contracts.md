# Goose OS — API Contracts

**Base URL**: `http://localhost:4001`
**Status**: NOT YET BUILT — all endpoints target Session 2

---

## Agents

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/agents` | List all agents with status, last run, schedule |
| `POST` | `/agents/{name}/run` | Start an agent run |
| `POST` | `/agents/{name}/stop` | Stop a running agent |

---

## Deal Pipeline

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/pipeline` | List all scout briefs with scores and status |
| `POST` | `/pipeline/{id}/pursue` | Mark deal as Pursue |
| `POST` | `/pipeline/{id}/watch` | Mark deal as Watch |
| `POST` | `/pipeline/{id}/kill` | Mark deal as Kill |

---

## Knowledge Base

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/knowledge` | List vault files and ChromaDB stats |
| `POST` | `/knowledge/ingest` | Trigger ChromaDB re-index of vault |

---

## System Health

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/system` | Services, models, resource stats (CPU/RAM/disk) |

---

## Cron Jobs

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/crons` | List all cron jobs with schedule and last run |
| `POST` | `/crons/{name}/toggle` | Enable or disable a cron job |
| `POST` | `/crons/{name}/run` | Trigger immediate cron run |

---

## Logs (WebSocket)

| Method | Path | Description |
|--------|------|-------------|
| `WS` | `/logs/{agent}` | Live log stream for a running agent |

---

## Telegram

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/telegram/log` | Recent Telegram notifications sent to Brady |

---

## Buy Box

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/buybox` | Update deal scoring thresholds and asset class filters |

---

## Response Conventions
- All responses: `application/json`
- Errors: `{ "detail": "message" }` with appropriate HTTP status
- Agent run responses: `{ "job_id": "string" }`
- Toggle responses: `{ "enabled": boolean }`
- WebSocket log stream: newline-delimited JSON log lines
