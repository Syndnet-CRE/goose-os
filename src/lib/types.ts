// Deal Pipeline
export type DealTier = 'urgent' | 'priority' | 'surface'
export type AssetClass = 'self-storage' | 'multifamily' | 'gas-station' | 'truck-stop' | 'land'

export interface DealBrief {
  id: string
  address: string
  asset_class: AssetClass
  score: number
  tier: DealTier
  signals: string[]
  signal_breakdown?: Record<string, number>
  owner_type: string
  written_at: string
}

// Agent Control
export type AgentStatus = 'idle' | 'running' | 'error'

export interface AgentRun {
  run_at: string
  duration_s: number
  files_written: number
  errors: number
  status: AgentStatus
}

export interface Agent {
  id: string
  name: string
  status: AgentStatus
  last_run: string
  files_written_today: number
  errors_today: number
  schedule: string
  config: Record<string, string>
  run_history: AgentRun[]
}

// Knowledge Base
export type ChromaStatus = 'indexed' | 'pending'

export interface KnowledgeFile {
  id: string
  name: string
  folder: string
  date: string
  source_agent: string
  word_count: number
  chroma_status: ChromaStatus
}

export interface KnowledgeFolder {
  name: string
  file_count: number
}

// Database
export interface DbTable {
  name: string
  rows: number
  size_mb: number
  last_updated: string
}

export interface DistressedProperty {
  id: string
  address: string
  score: number
  signals: string[]
  asset_class: AssetClass
}

// System Health
export type ServiceStatus = 'up' | 'down' | 'degraded'

export interface Service {
  name: string
  status: ServiceStatus
  url: string
  response_ms: number
}

export interface ModelStatus {
  name: string
  loaded: boolean
  vram_gb: number
  requests_today: number
}

export interface CronJob {
  id: string
  name: string
  schedule: string
  last_run: string
  next_run: string
  status: 'success' | 'failed' | 'running' | 'scheduled'
  enabled: boolean
}

// Communications
export interface EmailDraft {
  id: string
  subject: string
  to: string
  body: string
  agent: string
  created_at: string
}

export interface SentEmail {
  id: string
  subject: string
  to: string
  sent_at: string
}

// Content
export type ContentStatus = 'draft' | 'staged' | 'published'

export interface ContentItem {
  id: string
  title: string
  source_file: string
  status: ContentStatus
  platform: string
  created_at: string
  word_count: number
}

// Chat
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
  model?: string
}

// Research
export type ResearchStatus = 'queued' | 'running' | 'complete' | 'failed'

export interface ResearchTopic {
  id: string
  topic: string
  status: ResearchStatus
  agent: string
  started_at: string
  completed_at?: string
  output_file?: string
  word_count?: number
}

// Calendar
export interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  duration_min: number
  type: 'meeting' | 'task' | 'reminder' | 'follow-up'
  attendees?: string[]
}

export interface MeetingRequest {
  id: string
  from: string
  subject: string
  proposed_date: string
  proposed_time: string
  duration_min: number
}
