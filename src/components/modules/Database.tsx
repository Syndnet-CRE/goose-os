'use client'
import { useState } from 'react'
import { mockDbTables, mockDistressedProperties, mockDbSnapshot } from '@/lib/mock-data'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StatCell } from '@/components/ui/StatCell'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Play, Database as DbIcon } from 'lucide-react'

export function Database() {
  const [query, setQuery] = useState('SELECT address, score, asset_class FROM distress_flags WHERE score >= 12 ORDER BY score DESC LIMIT 10;')
  const [queryResult, setQueryResult] = useState<string | null>(null)

  const runQuery = () => {
    setQueryResult(`-- Mock result (FastAPI backend not yet connected)\n-- Query: ${query.trim()}\n\naddress                              | score | asset_class\n-------------------------------------|-------|-------------\n4821 Industrial Pkwy, Phoenix AZ     |    14 | self-storage\n1102 State Hwy 287, Amarillo TX      |    13 | truck-stop\n3309 Commerce Blvd, Las Vegas NV     |    12 | self-storage\n\n3 rows returned in 0.004s`)
  }

  return (
    <div className="space-y-6">
      {/* Snapshot stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card><StatCell label="Snapshot Age" value={mockDbSnapshot.age} sub="last ATTOM pull" /></Card>
        <Card><StatCell label="Total Rows" value={mockDbSnapshot.total_rows.toLocaleString()} sub="across all tables" /></Card>
        <Card><StatCell label="Total Size" value={`${mockDbSnapshot.total_size_gb} GB`} sub="SQLite file" /></Card>
      </div>

      {/* Table explorer */}
      <Card>
        <SectionLabel>Table Explorer</SectionLabel>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                {['Table', 'Rows', 'Size', 'Last Updated'].map(h => (
                  <th key={h} className="label text-muted text-left pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockDbTables.map(t => (
                <tr key={t.name} className="hover:bg-cream/50 transition-colors">
                  <td className="py-2 pr-4">
                    <div className="flex items-center gap-2">
                      <DbIcon size={11} className="text-muted" />
                      <span className="mono text-dark">{t.name}</span>
                    </div>
                  </td>
                  <td className="py-2 pr-4 mono text-muted">{t.rows.toLocaleString()}</td>
                  <td className="py-2 pr-4 mono text-muted">{t.size_mb >= 1000 ? `${(t.size_mb / 1000).toFixed(1)} GB` : `${t.size_mb} MB`}</td>
                  <td className="py-2 mono text-muted">{new Date(t.last_updated).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Top distressed */}
      <Card>
        <SectionLabel>Top Distressed Properties</SectionLabel>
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
