import type {
  DealBrief, Agent, AgentRun, KnowledgeFile, KnowledgeFolder,
  DbTable, DistressedProperty, Service, ModelStatus, CronJob,
  EmailDraft, SentEmail, ContentItem, ChatMessage, ResearchTopic,
  CalendarEvent, MeetingRequest
} from './types'

// ─── Deal Pipeline ────────────────────────────────────────────────────────────

export const mockDeals: DealBrief[] = [
  { id: 'd1', address: '4821 Industrial Pkwy, Phoenix AZ 85034', asset_class: 'self-storage', score: 14, tier: 'urgent', signals: ['absentee-owner', 'tax-delinquent', 'vacancy-spike'], owner_type: 'LLC', written_at: '2026-04-12T06:30:00Z' },
  { id: 'd2', address: '1102 State Hwy 287, Amarillo TX 79118', asset_class: 'truck-stop', score: 13, tier: 'urgent', signals: ['distressed-sale', 'probate-filing', 'below-market'], owner_type: 'Individual', written_at: '2026-04-12T06:45:00Z' },
  { id: 'd3', address: '3309 Commerce Blvd, Las Vegas NV 89118', asset_class: 'self-storage', score: 12, tier: 'urgent', signals: ['foreclosure-notice', 'code-violations', 'absentee-owner'], owner_type: 'Trust', written_at: '2026-04-11T18:00:00Z' },
  { id: 'd4', address: '7701 Airport Rd, Albuquerque NM 87121', asset_class: 'gas-station', score: 11, tier: 'priority', signals: ['tax-delinquent', 'deferred-maintenance'], owner_type: 'LLC', written_at: '2026-04-11T14:20:00Z' },
  { id: 'd5', address: '550 Warehouse Row, Denver CO 80216', asset_class: 'self-storage', score: 10, tier: 'priority', signals: ['absentee-owner', 'low-occupancy'], owner_type: 'Individual', written_at: '2026-04-11T10:10:00Z' },
  { id: 'd6', address: '9200 I-40 Frontage, Tucson AZ 85706', asset_class: 'truck-stop', score: 10, tier: 'priority', signals: ['distressed-sale', 'motivated-seller'], owner_type: 'Corp', written_at: '2026-04-11T08:00:00Z' },
  { id: 'd7', address: '1444 Rural Rte 12, Lubbock TX 79401', asset_class: 'land', score: 9, tier: 'priority', signals: ['tax-delinquent', 'long-hold'], owner_type: 'Individual', written_at: '2026-04-10T20:00:00Z' },
  { id: 'd8', address: '2800 Multifamily Ct, Oklahoma City OK 73109', asset_class: 'multifamily', score: 9, tier: 'priority', signals: ['below-market', 'deferred-maintenance', 'vacancy-spike'], owner_type: 'LLC', written_at: '2026-04-10T16:30:00Z' },
  { id: 'd9', address: '601 Sun Valley Dr, Scottsdale AZ 85251', asset_class: 'multifamily', score: 9, tier: 'priority', signals: ['absentee-owner', 'code-violations'], owner_type: 'Trust', written_at: '2026-04-10T12:00:00Z' },
  { id: 'd10', address: '3100 N Hwy 83, Childress TX 79201', asset_class: 'gas-station', score: 8, tier: 'priority', signals: ['motivated-seller', 'below-market'], owner_type: 'Individual', written_at: '2026-04-10T08:45:00Z' },
  { id: 'd11', address: '18 Industrial Loop, Flagstaff AZ 86001', asset_class: 'self-storage', score: 8, tier: 'priority', signals: ['tax-delinquent'], owner_type: 'LLC', written_at: '2026-04-09T22:00:00Z' },
  { id: 'd12', address: '4400 Cargo Way, El Paso TX 79925', asset_class: 'truck-stop', score: 8, tier: 'priority', signals: ['distressed-sale', 'absentee-owner'], owner_type: 'Corp', written_at: '2026-04-09T18:00:00Z' },
  { id: 'd13', address: '730 Valley Rd, Belen NM 87002', asset_class: 'land', score: 7, tier: 'surface', signals: ['long-hold', 'absentee-owner'], owner_type: 'Individual', written_at: '2026-04-09T14:00:00Z' },
  { id: 'd14', address: '2200 Storage Lane, Henderson NV 89014', asset_class: 'self-storage', score: 7, tier: 'surface', signals: ['low-occupancy'], owner_type: 'LLC', written_at: '2026-04-09T10:00:00Z' },
  { id: 'd15', address: '88 Freight Depot Rd, Odessa TX 79761', asset_class: 'truck-stop', score: 7, tier: 'surface', signals: ['deferred-maintenance'], owner_type: 'Individual', written_at: '2026-04-09T06:30:00Z' },
  { id: 'd16', address: '115 Acreage Blvd, Midland TX 79701', asset_class: 'land', score: 6, tier: 'surface', signals: ['absentee-owner'], owner_type: 'Trust', written_at: '2026-04-08T20:00:00Z' },
  { id: 'd17', address: '5050 Apartment Row, Tempe AZ 85281', asset_class: 'multifamily', score: 6, tier: 'surface', signals: ['below-market'], owner_type: 'LLC', written_at: '2026-04-08T16:00:00Z' },
  { id: 'd18', address: '300 Pump Station Rd, Hobbs NM 88240', asset_class: 'gas-station', score: 6, tier: 'surface', signals: ['motivated-seller'], owner_type: 'Individual', written_at: '2026-04-08T12:00:00Z' },
  { id: 'd19', address: '9900 Rural Hwy 60, Roswell NM 88201', asset_class: 'land', score: 5, tier: 'surface', signals: ['long-hold'], owner_type: 'Individual', written_at: '2026-04-08T08:00:00Z' },
  { id: 'd20', address: '6610 Mini Storage Dr, Mesa AZ 85205', asset_class: 'self-storage', score: 5, tier: 'surface', signals: ['absentee-owner'], owner_type: 'Corp', written_at: '2026-04-07T22:00:00Z' },
]

export const mockTelegramLog = [
  { id: 't1', sent_at: '2026-04-12T07:01:00Z', message: '🚨 URGENT: 4821 Industrial Pkwy scored 14 — foreclosure + tax delinquent + vacancy spike. Pursue?', tier: 'urgent' },
  { id: 't2', sent_at: '2026-04-12T06:46:00Z', message: '🚨 URGENT: 1102 State Hwy 287 scored 13 — probate filing + distressed sale. Truck stop.', tier: 'urgent' },
  { id: 't3', sent_at: '2026-04-11T18:01:00Z', message: '🚨 URGENT: 3309 Commerce Blvd scored 12 — foreclosure notice confirmed.', tier: 'urgent' },
  { id: 't4', sent_at: '2026-04-11T14:21:00Z', message: '⚡ PRIORITY: 7701 Airport Rd scored 11 — gas station, tax delinquent.', tier: 'priority' },
  { id: 't5', sent_at: '2026-04-11T10:11:00Z', message: '⚡ PRIORITY: 550 Warehouse Row scored 10 — self-storage, low occupancy.', tier: 'priority' },
  { id: 't6', sent_at: '2026-04-11T08:01:00Z', message: '⚡ PRIORITY: 9200 I-40 Frontage scored 10 — motivated seller confirmed.', tier: 'priority' },
  { id: 't7', sent_at: '2026-04-10T20:01:00Z', message: '⚡ PRIORITY: 1444 Rural Rte 12 scored 9 — land, long-hold + tax delinquent.', tier: 'priority' },
  { id: 't8', sent_at: '2026-04-10T16:31:00Z', message: '⚡ PRIORITY: 2800 Multifamily Ct scored 9 — multifamily, deferred maintenance.', tier: 'priority' },
  { id: 't9', sent_at: '2026-04-10T12:01:00Z', message: '📋 SURFACE: 601 Sun Valley Dr scored 9 — multifamily, code violations.', tier: 'surface' },
  { id: 't10', sent_at: '2026-04-10T08:46:00Z', message: '📋 SURFACE: 3100 N Hwy 83 scored 8 — gas station, motivated seller.', tier: 'surface' },
]

// ─── Agent Control ────────────────────────────────────────────────────────────

const makeRuns = (n: number): AgentRun[] =>
  Array.from({ length: n }, (_, i) => ({
    run_at: new Date(Date.now() - i * 3600000 * 6).toISOString(),
    duration_s: Math.floor(Math.random() * 120) + 10,
    files_written: Math.floor(Math.random() * 8),
    errors: i === 1 ? 1 : 0,
    status: i === 1 ? 'error' : 'idle' as 'error' | 'idle',
  }))

export const mockAgents: Agent[] = [
  {
    id: 'a1', name: 'Hunter', status: 'idle', last_run: '2026-04-12T06:00:00Z',
    files_written_today: 20, errors_today: 0, schedule: '0 6 * * *',
    config: { target_states: 'AZ,TX,NM,NV,CO', min_score: '5', batch_size: '50' },
    run_history: makeRuns(5),
  },
  {
    id: 'a2', name: 'Enricher', status: 'running', last_run: '2026-04-12T07:15:00Z',
    files_written_today: 12, errors_today: 0, schedule: '15 7 * * *',
    config: { enrichment_sources: 'propstream,attom,county-records', rate_limit: '10/min' },
    run_history: makeRuns(5),
  },
  {
    id: 'a3', name: 'Comp Engine', status: 'idle', last_run: '2026-04-12T05:30:00Z',
    files_written_today: 8, errors_today: 0, schedule: '30 5 * * *',
    config: { radius_miles: '5', comp_count: '6', method: 'adjusted-sales' },
    run_history: makeRuns(5),
  },
  {
    id: 'a4', name: 'DD Runner', status: 'error', last_run: '2026-04-12T04:00:00Z',
    files_written_today: 0, errors_today: 3, schedule: '0 4 * * *',
    config: { dd_checklist: 'full', permit_check: 'true', env_flag: 'true' },
    run_history: makeRuns(5),
  },
  {
    id: 'a5', name: 'Briefer', status: 'idle', last_run: '2026-04-12T06:30:00Z',
    files_written_today: 20, errors_today: 0, schedule: '30 6 * * *',
    config: { template: 'scout-brief-v3', output_folder: 'Deal Pipeline', tone: 'executive' },
    run_history: makeRuns(5),
  },
  {
    id: 'a6', name: 'Research Agent', status: 'running', last_run: '2026-04-12T07:00:00Z',
    files_written_today: 3, errors_today: 0, schedule: 'manual',
    config: { model: 'gemma3:4b', max_depth: '3', output_folder: 'Research' },
    run_history: makeRuns(5),
  },
  {
    id: 'a7', name: 'Morning Brief', status: 'idle', last_run: '2026-04-12T07:00:00Z',
    files_written_today: 1, errors_today: 0, schedule: '0 7 * * *',
    config: { channels: 'telegram,obsidian', format: 'markdown', include_deals: 'top5' },
    run_history: makeRuns(5),
  },
  {
    id: 'a8', name: 'Email Agent', status: 'idle', last_run: '2026-04-12T08:00:00Z',
    files_written_today: 4, errors_today: 0, schedule: '0 8 * * 1-5',
    config: { smtp_from: 'deals@parcyl.com', approve_before_send: 'true', daily_limit: '20' },
    run_history: makeRuns(5),
  },
]

// ─── Knowledge Base ───────────────────────────────────────────────────────────

export const mockFolders: KnowledgeFolder[] = [
  { name: 'Deal Pipeline', file_count: 8 },
  { name: 'Research', file_count: 6 },
  { name: 'Market Reports', file_count: 4 },
  { name: 'Due Diligence', file_count: 5 },
  { name: 'Comps', file_count: 3 },
  { name: 'Correspondence', file_count: 2 },
  { name: 'Architecture', file_count: 2 },
]

export const mockKnowledgeFiles: KnowledgeFile[] = [
  { id: 'k1', name: 'scout-brief-4821-industrial.md', folder: 'Deal Pipeline', date: '2026-04-12', source_agent: 'Briefer', word_count: 842, chroma_status: 'indexed' },
  { id: 'k2', name: 'scout-brief-1102-hwy287.md', folder: 'Deal Pipeline', date: '2026-04-12', source_agent: 'Briefer', word_count: 791, chroma_status: 'indexed' },
  { id: 'k3', name: 'scout-brief-3309-commerce.md', folder: 'Deal Pipeline', date: '2026-04-11', source_agent: 'Briefer', word_count: 809, chroma_status: 'indexed' },
  { id: 'k4', name: 'scout-brief-7701-airport.md', folder: 'Deal Pipeline', date: '2026-04-11', source_agent: 'Briefer', word_count: 756, chroma_status: 'indexed' },
  { id: 'k5', name: 'scout-brief-550-warehouse.md', folder: 'Deal Pipeline', date: '2026-04-11', source_agent: 'Briefer', word_count: 733, chroma_status: 'indexed' },
  { id: 'k6', name: 'morning-brief-2026-04-12.md', folder: 'Deal Pipeline', date: '2026-04-12', source_agent: 'Morning Brief', word_count: 1240, chroma_status: 'indexed' },
  { id: 'k7', name: 'deal-tracker-q2-2026.md', folder: 'Deal Pipeline', date: '2026-04-10', source_agent: 'Hunter', word_count: 2100, chroma_status: 'indexed' },
  { id: 'k8', name: 'pipeline-summary-week15.md', folder: 'Deal Pipeline', date: '2026-04-11', source_agent: 'Morning Brief', word_count: 680, chroma_status: 'pending' },
  { id: 'k9', name: 'self-storage-market-az-2026.md', folder: 'Research', date: '2026-04-10', source_agent: 'Research Agent', word_count: 4200, chroma_status: 'indexed' },
  { id: 'k10', name: 'truck-stop-thesis.md', folder: 'Research', date: '2026-04-09', source_agent: 'Research Agent', word_count: 3800, chroma_status: 'indexed' },
  { id: 'k11', name: 'gas-station-cap-rates-2026.md', folder: 'Research', date: '2026-04-08', source_agent: 'Research Agent', word_count: 2900, chroma_status: 'indexed' },
  { id: 'k12', name: 'multifamily-sunbelt-outlook.md', folder: 'Research', date: '2026-04-07', source_agent: 'Research Agent', word_count: 5100, chroma_status: 'indexed' },
  { id: 'k13', name: 'land-banking-strategy.md', folder: 'Research', date: '2026-04-06', source_agent: 'Research Agent', word_count: 3300, chroma_status: 'pending' },
  { id: 'k14', name: 'propstream-data-quality-notes.md', folder: 'Research', date: '2026-04-05', source_agent: 'Enricher', word_count: 1200, chroma_status: 'indexed' },
  { id: 'k15', name: 'phoenix-self-storage-q1-report.md', folder: 'Market Reports', date: '2026-04-01', source_agent: 'Research Agent', word_count: 6800, chroma_status: 'indexed' },
  { id: 'k16', name: 'texas-truck-stop-market-2026.md', folder: 'Market Reports', date: '2026-03-28', source_agent: 'Research Agent', word_count: 5900, chroma_status: 'indexed' },
  { id: 'k17', name: 'nm-land-sales-q1-2026.md', folder: 'Market Reports', date: '2026-03-25', source_agent: 'Research Agent', word_count: 4100, chroma_status: 'indexed' },
  { id: 'k18', name: 'nv-storage-demand-report.md', folder: 'Market Reports', date: '2026-03-20', source_agent: 'Research Agent', word_count: 3700, chroma_status: 'indexed' },
  { id: 'k19', name: 'dd-4821-industrial-pkwy.md', folder: 'Due Diligence', date: '2026-04-12', source_agent: 'DD Runner', word_count: 2800, chroma_status: 'pending' },
  { id: 'k20', name: 'dd-1102-hwy287-checklist.md', folder: 'Due Diligence', date: '2026-04-12', source_agent: 'DD Runner', word_count: 2600, chroma_status: 'pending' },
  { id: 'k21', name: 'environmental-check-template.md', folder: 'Due Diligence', date: '2026-04-01', source_agent: 'DD Runner', word_count: 1800, chroma_status: 'indexed' },
  { id: 'k22', name: 'title-search-protocol.md', folder: 'Due Diligence', date: '2026-03-15', source_agent: 'DD Runner', word_count: 1400, chroma_status: 'indexed' },
  { id: 'k23', name: 'zoning-check-az-nm-tx.md', folder: 'Due Diligence', date: '2026-03-10', source_agent: 'DD Runner', word_count: 2200, chroma_status: 'indexed' },
  { id: 'k24', name: 'comps-4821-industrial.md', folder: 'Comps', date: '2026-04-12', source_agent: 'Comp Engine', word_count: 920, chroma_status: 'indexed' },
  { id: 'k25', name: 'comps-1102-hwy287.md', folder: 'Comps', date: '2026-04-12', source_agent: 'Comp Engine', word_count: 880, chroma_status: 'indexed' },
  { id: 'k26', name: 'comps-3309-commerce.md', folder: 'Comps', date: '2026-04-11', source_agent: 'Comp Engine', word_count: 860, chroma_status: 'indexed' },
  { id: 'k27', name: 'email-owner-4821-industrial.md', folder: 'Correspondence', date: '2026-04-12', source_agent: 'Email Agent', word_count: 340, chroma_status: 'indexed' },
  { id: 'k28', name: 'email-owner-1102-hwy287.md', folder: 'Correspondence', date: '2026-04-12', source_agent: 'Email Agent', word_count: 310, chroma_status: 'indexed' },
  { id: 'k29', name: 'goose-os-architecture.md', folder: 'Architecture', date: '2026-04-01', source_agent: 'Manual', word_count: 5200, chroma_status: 'indexed' },
  { id: 'k30', name: 'api-contracts-v1.md', folder: 'Architecture', date: '2026-04-05', source_agent: 'Manual', word_count: 3800, chroma_status: 'indexed' },
]

export const mockChromaStats = {
  total_chunks: 48231,
  last_sync: '2026-04-12T07:30:00Z',
  indexed_files: 26,
  pending_files: 4,
}

export const mockDailyIntake = { today: 7, avg: 4.2, week: [3, 5, 4, 6, 2, 4, 7] }

// ─── Database ─────────────────────────────────────────────────────────────────

export const mockDbTables: DbTable[] = [
  { name: 'properties', rows: 444312, size_mb: 2840, last_updated: '2026-04-12T02:00:00Z' },
  { name: 'ownership', rows: 444312, size_mb: 1240, last_updated: '2026-04-12T02:00:00Z' },
  { name: 'sales_transactions', rows: 1521885, size_mb: 8910, last_updated: '2026-04-12T02:00:00Z' },
  { name: 'tax_records', rows: 444312, size_mb: 920, last_updated: '2026-04-12T02:00:00Z' },
  { name: 'distress_flags', rows: 18441, size_mb: 84, last_updated: '2026-04-12T06:05:00Z' },
  { name: 'deal_pipeline', rows: 20, size_mb: 1, last_updated: '2026-04-12T07:00:00Z' },
  { name: 'comps', rows: 92844, size_mb: 540, last_updated: '2026-04-12T05:30:00Z' },
  { name: 'zoning', rows: 188200, size_mb: 620, last_updated: '2026-04-10T02:00:00Z' },
  { name: 'permits', rows: 340188, size_mb: 1840, last_updated: '2026-04-11T02:00:00Z' },
  { name: 'flood_zones', rows: 88100, size_mb: 220, last_updated: '2026-04-01T02:00:00Z' },
  { name: 'census_blocks', rows: 220141, size_mb: 480, last_updated: '2026-03-01T02:00:00Z' },
  { name: 'contacts', rows: 2841, size_mb: 12, last_updated: '2026-04-12T08:00:00Z' },
  { name: 'agent_runs', rows: 4402, size_mb: 8, last_updated: '2026-04-12T07:30:00Z' },
  { name: 'email_log', rows: 841, size_mb: 4, last_updated: '2026-04-12T08:00:00Z' },
]

export const mockDistressedProperties: DistressedProperty[] = [
  { id: 'dp1', address: '4821 Industrial Pkwy, Phoenix AZ', score: 14, signals: ['absentee-owner', 'tax-delinquent', 'vacancy-spike'], asset_class: 'self-storage' },
  { id: 'dp2', address: '1102 State Hwy 287, Amarillo TX', score: 13, signals: ['distressed-sale', 'probate-filing', 'below-market'], asset_class: 'truck-stop' },
  { id: 'dp3', address: '3309 Commerce Blvd, Las Vegas NV', score: 12, signals: ['foreclosure-notice', 'code-violations'], asset_class: 'self-storage' },
  { id: 'dp4', address: '7701 Airport Rd, Albuquerque NM', score: 11, signals: ['tax-delinquent', 'deferred-maintenance'], asset_class: 'gas-station' },
  { id: 'dp5', address: '550 Warehouse Row, Denver CO', score: 10, signals: ['absentee-owner', 'low-occupancy'], asset_class: 'self-storage' },
]

export const mockDbSnapshot = { age: '2 hours ago', total_rows: 3207785, total_size_gb: 17.8 }

// ─── System Health ────────────────────────────────────────────────────────────

export const mockServices: Service[] = [
  { name: 'FastAPI Backend', status: 'up', url: 'localhost:4001', response_ms: 42 },
  { name: 'ChromaDB', status: 'up', url: 'localhost:8000', response_ms: 18 },
  { name: 'Ollama', status: 'up', url: 'localhost:11434', response_ms: 91 },
  { name: 'Goose OS Frontend', status: 'up', url: 'localhost:3000', response_ms: 24 },
  { name: 'PostgreSQL', status: 'up', url: 'localhost:5432', response_ms: 8 },
  { name: 'Telegram Webhook', status: 'degraded', url: 'api.telegram.org', response_ms: 340 },
]

export const mockModels: ModelStatus[] = [
  { name: 'gemma3:4b', loaded: true, vram_gb: 4.2, requests_today: 841 },
  { name: 'claude-sonnet-4-6', loaded: true, vram_gb: 0, requests_today: 124 },
  { name: 'nomic-embed-text', loaded: true, vram_gb: 0.8, requests_today: 2204 },
]

export const mockCronJobs: CronJob[] = [
  { id: 'c1', name: 'Hunter', schedule: '0 6 * * *', last_run: '2026-04-12T06:00:00Z', next_run: '2026-04-13T06:00:00Z', status: 'success', enabled: true },
  { id: 'c2', name: 'Enricher', schedule: '15 7 * * *', last_run: '2026-04-12T07:15:00Z', next_run: '2026-04-13T07:15:00Z', status: 'running', enabled: true },
  { id: 'c3', name: 'Comp Engine', schedule: '30 5 * * *', last_run: '2026-04-12T05:30:00Z', next_run: '2026-04-13T05:30:00Z', status: 'success', enabled: true },
  { id: 'c4', name: 'DD Runner', schedule: '0 4 * * *', last_run: '2026-04-12T04:00:00Z', next_run: '2026-04-13T04:00:00Z', status: 'failed', enabled: true },
  { id: 'c5', name: 'Morning Brief', schedule: '0 7 * * *', last_run: '2026-04-12T07:00:00Z', next_run: '2026-04-13T07:00:00Z', status: 'success', enabled: true },
  { id: 'c6', name: 'Email Agent', schedule: '0 8 * * 1-5', last_run: '2026-04-12T08:00:00Z', next_run: '2026-04-14T08:00:00Z', status: 'success', enabled: false },
]

export const mockResources = { cpu_pct: 34, ram_pct: 62, disk_pct: 41, ram_used_gb: 19.8, ram_total_gb: 32, disk_used_tb: 0.82, disk_total_tb: 2 }

// ─── Communications ───────────────────────────────────────────────────────────

export const mockEmailDrafts: EmailDraft[] = [
  {
    id: 'e1', subject: 'Inquiry — 4821 Industrial Pkwy, Phoenix AZ 85034', to: 'owner@llc-phoenix.com', agent: 'Email Agent',
    created_at: '2026-04-12T08:01:00Z',
    body: `Hi,\n\nI came across your property at 4821 Industrial Pkwy and wanted to reach out directly. We're a private buyer actively acquiring self-storage facilities in the Phoenix metro and would be interested in discussing a potential purchase.\n\nWe can close quickly with cash and handle all paperwork. No listing fees or commissions.\n\nWould you be open to a brief call this week?\n\nBest,\nBrady Irwin\nParcyl Capital`,
  },
  {
    id: 'e2', subject: 'Off-Market Interest — 1102 State Hwy 287, Amarillo TX', to: 'seller@hwy287trust.com', agent: 'Email Agent',
    created_at: '2026-04-12T08:05:00Z',
    body: `Hello,\n\nI noticed the truck stop at 1102 State Hwy 287 and wanted to connect. We specialize in acquiring highway commercial properties and are actively looking in the Amarillo corridor.\n\nIf you've considered selling, we'd love to make a straightforward, no-pressure offer.\n\nAvailable to connect anytime.\n\nRegards,\nBrady Irwin\nParcyl Capital`,
  },
  {
    id: 'e3', subject: 'Acquisition Interest — 9200 I-40 Frontage, Tucson AZ', to: 'corp.real.estate@bigco.com', agent: 'Email Agent',
    created_at: '2026-04-12T08:09:00Z',
    body: `Hi,\n\nWe have strong interest in the truck stop property at 9200 I-40 Frontage Road. Our team acquires highway assets across the Southwest and this location fits our criteria well.\n\nWe can move quickly and operate discreetly. Happy to sign an NDA before any detailed discussions.\n\nLooking forward to your thoughts.\n\nBrady Irwin\nParcyl Capital`,
  },
]

export const mockSentEmails: SentEmail[] = [
  { id: 'se1', subject: 'Inquiry — 3309 Commerce Blvd, Las Vegas NV', to: 'trust@commerceblvd.net', sent_at: '2026-04-11T08:30:00Z' },
  { id: 'se2', subject: 'Off-Market Interest — 7701 Airport Rd, Albuquerque', to: 'manager@abqgas.com', sent_at: '2026-04-10T09:00:00Z' },
  { id: 'se3', subject: 'Acquisition Inquiry — 550 Warehouse Row, Denver CO', to: 'owner@warehouserow.com', sent_at: '2026-04-09T08:45:00Z' },
  { id: 'se4', subject: 'Property Interest — 601 Sun Valley Dr, Scottsdale', to: 'sunvalley.trust@email.com', sent_at: '2026-04-08T08:15:00Z' },
]

// ─── Content ──────────────────────────────────────────────────────────────────

export const mockContentItems: ContentItem[] = [
  { id: 'ct1', title: 'Why Self-Storage Is the Quiet Outperformer of 2026', source_file: 'self-storage-market-az-2026.md', status: 'staged', platform: 'Beehiiv', created_at: '2026-04-11T20:00:00Z', word_count: 1200 },
  { id: 'ct2', title: 'Truck Stops as Alternative Assets: A Practical Guide', source_file: 'truck-stop-thesis.md', status: 'draft', platform: 'Beehiiv', created_at: '2026-04-10T18:00:00Z', word_count: 1400 },
  { id: 'ct3', title: 'The Sunbelt Multifamily Correction — Opportunity or Trap?', source_file: 'multifamily-sunbelt-outlook.md', status: 'draft', platform: 'Beehiiv', created_at: '2026-04-09T16:00:00Z', word_count: 1100 },
  { id: 'ct4', title: 'Gas Station Cap Rates: What the Data Says in 2026', source_file: 'gas-station-cap-rates-2026.md', status: 'published', platform: 'Beehiiv', created_at: '2026-04-07T14:00:00Z', word_count: 980 },
  { id: 'ct5', title: 'Land Banking in the Southwest: A Contrarian Play', source_file: 'land-banking-strategy.md', status: 'draft', platform: 'Beehiiv', created_at: '2026-04-06T12:00:00Z', word_count: 1300 },
]

// ─── Calendar ─────────────────────────────────────────────────────────────────

export const mockCalendarEvents: CalendarEvent[] = [
  { id: 'ev1', title: 'Seller Call — 4821 Industrial Pkwy', date: '2026-04-12', time: '10:00', duration_min: 30, type: 'meeting', attendees: ['Brady Irwin', 'Seller LLC'] },
  { id: 'ev2', title: 'Morning Brief Review', date: '2026-04-12', time: '07:30', duration_min: 15, type: 'task' },
  { id: 'ev3', title: 'DD Review — 3309 Commerce Blvd', date: '2026-04-13', time: '09:00', duration_min: 60, type: 'meeting' },
  { id: 'ev4', title: 'Beehiiv Post Deadline', date: '2026-04-14', time: '12:00', duration_min: 0, type: 'reminder' },
  { id: 'ev5', title: 'Portfolio Review', date: '2026-04-15', time: '14:00', duration_min: 90, type: 'meeting', attendees: ['Brady Irwin', 'Advisor'] },
  { id: 'ev6', title: 'Follow-up — Amarillo Truck Stop', date: '2026-04-16', time: '11:00', duration_min: 30, type: 'follow-up' },
  { id: 'ev7', title: 'Weekly Pipeline Review', date: '2026-04-17', time: '09:00', duration_min: 60, type: 'meeting' },
  { id: 'ev8', title: 'Content Approval — Self-Storage Article', date: '2026-04-18', time: '15:00', duration_min: 20, type: 'task' },
]

export const mockMeetingRequests: MeetingRequest[] = [
  { id: 'mr1', from: 'john.broker@cbre.com', subject: 'Property Portfolio Discussion', proposed_date: '2026-04-14', proposed_time: '11:00', duration_min: 45 },
  { id: 'mr2', from: 'sarah@lwrealty.com', subject: 'Listing Agent Intro — Phoenix Listings', proposed_date: '2026-04-15', proposed_time: '10:00', duration_min: 30 },
]

// ─── Chat ─────────────────────────────────────────────────────────────────────

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg1', role: 'system', model: 'system',
    content: 'Goose OS context loaded: 30 vault files (48,231 ChromaDB chunks), 20 active deal briefs, last sync 7:30 AM. Top urgent: 4821 Industrial Pkwy (score 14).',
    timestamp: '2026-04-12T07:30:00Z',
  },
  {
    id: 'msg2', role: 'user',
    content: 'What are the top 3 deals I should look at today?',
    timestamp: '2026-04-12T07:31:00Z',
  },
  {
    id: 'msg3', role: 'assistant', model: 'gemma3:4b',
    content: `Based on this morning's scout briefs, here are your top 3:\n\n**1. 4821 Industrial Pkwy, Phoenix AZ — Score 14 (URGENT)**\nSelf-storage. Triple signal hit: absentee owner, tax delinquent 2+ years, and a vacancy spike from 88% to 61% in 90 days. Owner is an LLC with no local agent. This is your best shot at a motivated off-market deal today.\n\n**2. 1102 State Hwy 287, Amarillo TX — Score 13 (URGENT)**\nTruck stop at a high-traffic I-40 interchange. Probate filing detected — estate sale likely. Listed below market by ~18%. Act fast, this one is visible.\n\n**3. 3309 Commerce Blvd, Las Vegas NV — Score 12 (URGENT)**\nSelf-storage with a foreclosure notice filed 3 weeks ago. Code violations suggest deferred maintenance. Bank is likely to accept a short sale. Worth a direct call to the lender.\n\nWant me to draft outreach emails for any of these?`,
    timestamp: '2026-04-12T07:31:22Z',
  },
]

// ─── Research ─────────────────────────────────────────────────────────────────

export const mockResearchTopics: ResearchTopic[] = [
  { id: 'r1', topic: 'Self-storage demand drivers in Sun Belt metros 2026', status: 'complete', agent: 'Research Agent', started_at: '2026-04-10T08:00:00Z', completed_at: '2026-04-10T08:42:00Z', output_file: 'self-storage-market-az-2026.md', word_count: 4200 },
  { id: 'r2', topic: 'Truck stop M&A activity and cap rate trends Q1 2026', status: 'complete', agent: 'Research Agent', started_at: '2026-04-09T09:00:00Z', completed_at: '2026-04-09T09:38:00Z', output_file: 'truck-stop-thesis.md', word_count: 3800 },
  { id: 'r3', topic: 'Multifamily rent growth deceleration in Sunbelt metros', status: 'running', agent: 'Research Agent', started_at: '2026-04-12T07:00:00Z' },
  { id: 'r4', topic: 'Gas station environmental liability: Phase I cost benchmarks', status: 'queued', agent: 'Research Agent', started_at: '2026-04-12T07:05:00Z' },
  { id: 'r5', topic: 'Land rezoning timelines in NM, TX, AZ counties', status: 'queued', agent: 'Research Agent', started_at: '2026-04-12T07:06:00Z' },
]
