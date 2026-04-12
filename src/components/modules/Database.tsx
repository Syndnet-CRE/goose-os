'use client'
import { useState, useEffect } from 'react'
import { mockDistressedProperties } from '@/lib/mock-data'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StatCell } from '@/components/ui/StatCell'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Play, Database as DbIcon } from 'lucide-react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

interface SnapshotInfo {
  path: string
  exists: boolean
  size_mb?: number
  last_modified?: string
  error?: string
}

interface ServiceStatus {
  name: string
  status: 'up' | 'down' | 'degraded'
}

export function Database() {
  const [query, setQuery] = useState('SELECT address, score, asset_class FROM distress_flags WHERE score >= 12 ORDER BY score DESC LIMIT 10;')
  const [queryResult, setQueryResult] = useState<string | null>(null)
  const [snapshot, setSnapshot] = useState<SnapshotInfo | null>(null)
  const [pgStatus, setPgStatus] = useState<string>('—')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/api/system/snapshot-info`)
      .then(r => r.json())
      .then(setSnapshot)
      .catch(() => null)

    fetch(`${API_BASE}/api/system/health`)
      .then(r => r.json())
      .then((data: { services: ServiceStatus[] }) => {
        const pg = data.services?.find((s: ServiceStatus) => s.name === 'PostgreSQL')
        if (pg) setPgStatus(pg.status)
      })
      .catch(() => null)
      .finally(() => setLoading(false))
  }, [])

  const runQuery = () => {
    setQueryResult(`-- SQL query runner requires direct DB connection (coming in Session 4)\n-- Query: ${query.trim()}\n\nPostgreSQL: ${pgStatus}\nSnapshot: ${snapshot?.exists ? `${snapshot.size_mb}MB` : 'not found'}`)
  }

  const snapshotAge = snapshot?.last_modified
    ? (() => {
        const diff = Date.now() - new Date(snapshot.last_modified).getTime()
        const days = Math.floor(diff / 86400000)
        return days === 0 ? 'Today' : `${days}d ago`
      })()
    : '—'

  return (
    <div className="space-y-6">
      {/* Snapshot stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <StatCell
            label="Snapshot Age"
            value={loading ? '…' : snapshotAge}
            sub="last ATTOM pull"
          />
        </Card>
        <Card>
          <StatCell
            label="Snapshot Size"
            value={loading ? '…' : snapshot?.size_mb ? `${snapshot.size_mb} MB` : '—'}
            sub="SQLite file"
          />
        </Card>
        <Card>
          <StatCell
            label="PostgreSQL"
            value={loading ? '…' : pgStatus}
            sub="Docker container"
            accent={pgStatus === 'up' ? 'teal' : 'urgent'}
          />
        </Card>
      </div>

      {/* Top distressed from pipeline */}
      <Card>
        <SectionLabel>Top Distressed Properties (from Pipeline)</SectionLabel>
        <div className="divide-y divide-border">
          {mockDistressedProperties.map(p => (
            <div key={p.id} className="py-3 flex items-start gap-4">
              <span className={`font-playfair font-bold text-2xl w-10 shrink-0 ${p.score >= 12 ? 'text-urgent' : p.score >= 8 ? 'text-orange' : 'text-teal'}`}>
                {p.score}
              </span>
              <div className="flex-1">
                <p className="text-sm font-sans font-medium text-dark">{p.address}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {p.signals.map(s => (
                    <span key={s} className="label text-muted bg-cream px-2 py-0.5 rounded text-[9px]">{s}</span>
                  ))}
                </div>
              </div>
              <Badge variant="muted">{p.asset_class}</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Snapshot info */}
      {snapshot?.exists && (
        <Card>
          <SectionLabel>SQLite Snapshot</SectionLabel>
          <div className="mono text-xs text-muted space-y-1">
            <div>Path: {snapshot.path}</div>
            <div>Size: {snapshot.size_mb} MB</div>
            <div>Last modified: {snapshot.last_modified ? new Date(snapshot.last_modified).toLocaleString() : '—'}</div>
          </div>
        </Card>
      )}

      {/* Query input */}
      <Card>
        <SectionLabel>SQL Query</SectionLabel>
        <textarea
          value={query}
          onChange={e => setQuery(e.target.value)}
          rows={3}
          className="w-full mono text-sm border border-border rounded px-3 py-2 bg-cream text-dark outline-none focus:border-teal transition-colors resize-none"
        />
        <div className="flex justify-end mt-2">
          <Button variant="teal" size="sm" onClick={runQuery}>
            <Play size={12} /> Run Query
          </Button>
        </div>
        {queryResult && (
          <pre className="mt-3 mono text-xs bg-dark text-teal-soft rounded p-3 overflow-x-auto whitespace-pre-wrap">
            {queryResult}
          </pre>
        )}
      </Card>
    </div>
  )
}
