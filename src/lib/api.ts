import type { DealBrief, Agent, Service, CronJob } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

export async function apiGet<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`)
    if (!res.ok) return null
    return res.json()
  } catch {
    console.error(`[api] GET ${path} failed`)
    return null
  }
}

export async function apiPost<T>(path: string, body: unknown = {}): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    console.error(`[api] POST ${path} failed`)
    return null
  }
}

// ── Deal Pipeline ─────────────────────────────────────────────────────────────

export interface ApiDeal {
  id: string
  attom_id: string
  address: string
  city: string
  asset_class: string
  score: number
  tier: 'urgent' | 'priority' | 'surface'
  signals: string[]
  signal_breakdown?: Record<string, number>
  status: string
  date: string
  written_at: string
  owner_type: string
  folder: string
}

export interface PipelineStats {
  total: number
  urgent: number
  priority: number
  surface: number
  by_asset_class: Record<string, number>
}

export async function fetchPipeline(): Promise<ApiDeal[]> {
  return (await apiGet<ApiDeal[]>('/api/pipeline')) ?? []
}

export async function fetchPipelineStats(): Promise<PipelineStats | null> {
  return apiGet<PipelineStats>('/api/pipeline/stats')
}

export async function pipelinePursue(folder: string) {
  return apiPost(`/api/pipeline/${encodeURIComponent(folder)}/pursue`)
}

export async function pipelineWatch(folder: string) {
  return apiPost(`/api/pipeline/${encodeURIComponent(folder)}/watch`)
}

export async function pipelineKill(folder: string, reason: string) {
  return apiPost(`/api/pipeline/${encodeURIComponent(folder)}/kill`, { reason })
}

// ── System Health ─────────────────────────────────────────────────────────────

export interface ApiService {
  name: string
  url: string
  status: 'up' | 'down' | 'degraded'
  container_id: string
}

export interface ApiModel {
  name: string
  size_gb: number
  loaded: boolean
}

export interface SystemHealth {
  services: ApiService[]
  models: ApiModel[]
  timestamp: string
}

export interface ApiCron {
  schedule: string
  name: string
  file: string
  command: string
  status: string
}

export async function fetchSystemHealth(): Promise<SystemHealth | null> {
  return apiGet<SystemHealth>('/api/system/health')
}

export async function fetchCrons(): Promise<ApiCron[]> {
  return (await apiGet<ApiCron[]>('/api/system/crons')) ?? []
}

// ── Agents ────────────────────────────────────────────────────────────────────

export interface ApiAgent {
  id: string
  name: string
  file: string
  status: 'idle' | 'running' | 'error'
  built: boolean
  last_run: string
  files_written_today: number
  errors_today: number
  schedule: string
  description: string
  config: Record<string, string>
  run_history: []
}

export async function fetchAgents(): Promise<ApiAgent[]> {
  return (await apiGet<ApiAgent[]>('/api/agents')) ?? []
}

export async function triggerAgent(name: string) {
  return apiPost(`/api/agents/${name}/run`)
}

// ── Knowledge ─────────────────────────────────────────────────────────────────

export interface KnowledgeStats {
  total_files: number
  total_chunks: number
  last_sync: string
  vault_path: string
}

export async function fetchKnowledgeStats(): Promise<KnowledgeStats | null> {
  return apiGet<KnowledgeStats>('/api/knowledge/stats')
}
