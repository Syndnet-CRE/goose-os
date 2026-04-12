'use client'
import { useState, useEffect } from 'react'
import { mockDeals, mockTelegramLog } from '@/lib/mock-data'
import { DealBrief, DealTier, AssetClass } from '@/lib/types'
import { fetchPipeline, ApiDeal } from '@/lib/api'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { StatCell } from '@/components/ui/StatCell'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SlidersHorizontal, Filter } from 'lucide-react'

const tierVariant: Record<DealTier, 'urgent' | 'priority' | 'surface'> = {
  urgent: 'urgent', priority: 'priority', surface: 'surface'
}
const assetColors: Record<AssetClass, string> = {
  'self-storage': 'text-teal', 'multifamily': 'text-blue', 'gas-station': 'text-orange',
  'truck-stop': 'text-purple', 'land': 'text-muted'
}

function apiDealToDealBrief(d: ApiDeal): DealBrief {
  const validAssets: AssetClass[] = ['self-storage', 'multifamily', 'gas-station', 'truck-stop', 'land']
  const asset = validAssets.includes(d.asset_class as AssetClass) ? d.asset_class as AssetClass : 'multifamily'
  return {
    id:               d.id,
    address:          d.address,
    asset_class:      asset,
    score:            d.score,
    tier:             d.tier,
    signals:          d.signals,
    signal_breakdown: d.signal_breakdown,
    owner_type:       d.owner_type || 'Unknown',
    written_at:       d.written_at || d.date + 'T06:00:00Z',
  }
}

export function DealPipeline() {
  const [deals, setDeals] = useState<DealBrief[]>([])
  const [loading, setLoading] = useState(true)
  const [tierFilter, setTierFilter] = useState<DealTier | 'all'>('all')
  const [assetFilter, setAssetFilter] = useState<AssetClass | 'all'>('all')
  const [sort, setSort] = useState<'score' | 'date'>('score')
  const [thresholds, setThresholds] = useState({ surface: 5, priority: 8, urgent: 12 })
  const [batchCap, setBatchCap] = useState(25)

  useEffect(() => {
    fetchPipeline().then(apiDeals => {
      if (apiDeals && apiDeals.length > 0) {
        setDeals(apiDeals.map(apiDealToDealBrief))
      }
      setLoading(false)
    })
  }, [])

  const urgent = deals.filter(d => d.tier === 'urgent').length
  const priority = deals.filter(d => d.tier === 'priority').length
  const surface = deals.filter(d => d.tier === 'surface').length

  const filtered = deals
    .filter(d => tierFilter === 'all' || d.tier === tierFilter)
    .filter(d => assetFilter === 'all' || d.asset_class === assetFilter)
    .sort((a, b) => sort === 'score' ? b.score - a.score : new Date(b.written_at).getTime() - new Date(a.written_at).getTime())

  const scoreMax = 16
  const total = deals.length || 1
  const bars = [
    { label: 'Urgent (12+)', count: urgent, color: 'bg-urgent', pct: (urgent / total) * 100 },
    { label: 'Priority (8-11)', count: priority, color: 'bg-orange', pct: (priority / total) * 100 },
    { label: 'Surface (5-7)', count: surface, color: 'bg-teal', pct: (surface / total) * 100 },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card><StatCell label="Total Leads" value={loading ? '…' : deals.length} sub="this batch" /></Card>
        <Card><StatCell label="Urgent" value={urgent} sub="score 12+" accent="urgent" /></Card>
        <Card><StatCell label="Priority" value={priority} sub="score 8-11" accent="orange" /></Card>
        <Card><StatCell label="Surface" value={surface} sub="score 5-7" accent="teal" /></Card>
      </div>

      {/* Score distribution */}
      <Card>
        <SectionLabel>Score Distribution</SectionLabel>
        <div className="space-y-3">
          {bars.map(b => (
            <div key={b.label} className="flex items-center gap-3">
              <span className="label text-muted w-32">{b.label}</span>
              <div className="flex-1 h-5 bg-border rounded overflow-hidden">
                <div className={`${b.color} h-full rounded transition-all`} style={{ width: `${b.pct}%` }} />
              </div>
              <span className="mono text-dark w-6 text-right">{b.count}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1 bg-white border border-border rounded p-1">
          {(['all', 'urgent', 'priority', 'surface'] as const).map(t => (
            <button key={t} onClick={() => setTierFilter(t)}
              className={`label px-3 py-1 rounded transition-colors ${tierFilter === t ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}>
              {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <select
          value={assetFilter}
          onChange={e => setAssetFilter(e.target.value as AssetClass | 'all')}
          className="body text-sm border border-border rounded px-3 py-1.5 bg-white text-dark outline-none"
        >
          <option value="all">All Asset Classes</option>
          <option value="self-storage">Self-Storage</option>
          <option value="multifamily">Multifamily</option>
          <option value="gas-station">Gas Station</option>
          <option value="truck-stop">Truck Stop</option>
          <option value="land">Land</option>
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value as 'score' | 'date')}
          className="body text-sm border border-border rounded px-3 py-1.5 bg-white text-dark outline-none"
        >
          <option value="score">Sort: Score</option>
          <option value="date">Sort: Date</option>
        </select>

        <span className="label text-muted ml-auto">{filtered.length} results</span>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(deal => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        {/* Threshold controls */}
        <Card>
          <SectionLabel>Threshold Controls</SectionLabel>
          <div className="space-y-4">
            {(['surface', 'priority', 'urgent'] as const).map(tier => (
              <div key={tier}>
                <div className="flex justify-between mb-1">
                  <span className="label text-muted">{tier.charAt(0).toUpperCase() + tier.slice(1)} min score</span>
                  <span className="mono text-dark">{thresholds[tier]}</span>
                </div>
                <input type="range" min={1} max={scoreMax}
                  value={thresholds[tier]}
                  onChange={e => setThresholds(prev => ({ ...prev, [tier]: +e.target.value }))}
                  className="w-full accent-teal" />
              </div>
            ))}
            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <span className="label text-muted">Batch Cap</span>
              <input type="number" value={batchCap} min={1} max={100}
                onChange={e => setBatchCap(+e.target.value)}
                className="mono border border-border rounded px-2 py-1 w-20 text-sm text-dark bg-white outline-none" />
              <span className="body text-xs">per run</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="label text-muted">Telegram Gate</span>
              <select className="body text-sm border border-border rounded px-2 py-1 bg-white text-dark outline-none flex-1">
                <option>Priority + Urgent</option>
                <option>Urgent Only</option>
                <option>All</option>
                <option>Off</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Telegram log */}
        <Card>
          <SectionLabel>Telegram Log</SectionLabel>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {mockTelegramLog.map(msg => (
              <div key={msg.id} className="flex gap-2 text-xs pb-2 border-b border-border last:border-0">
                <Badge variant={msg.tier as 'urgent' | 'priority' | 'surface'} className="shrink-0 mt-0.5">
                  {msg.tier}
                </Badge>
                <div>
                  <p className="text-dark text-xs leading-relaxed">{msg.message}</p>
                  <p suppressHydrationWarning className="mono text-muted mt-0.5">{new Date(msg.sent_at).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function DealCard({ deal }: { deal: DealBrief }) {
  const [action, setAction] = useState<'pursue' | 'watch' | 'kill' | null>(null)
  return (
    <Card className={action === 'kill' ? 'opacity-40' : action === 'pursue' ? 'border-teal' : ''}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-dark leading-tight truncate">{deal.address}</p>
          <p className={`text-xs mt-0.5 ${assetColors[deal.asset_class]}`}>
            {deal.asset_class.replace('-', ' ')}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1 ml-2">
          <span className={`font-playfair font-bold text-3xl leading-none ${deal.tier === 'urgent' ? 'text-urgent' : deal.tier === 'priority' ? 'text-orange' : 'text-teal'}`}>
            {deal.score}
          </span>
          <Badge variant={tierVariant[deal.tier]}>{deal.tier}</Badge>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {deal.signal_breakdown
          ? Object.entries(deal.signal_breakdown).slice(0, 4).map(([sig, pts]) => (
              <span key={sig} className="label text-muted bg-cream px-2 py-0.5 rounded text-[9px] flex items-center gap-1">
                {sig.replace(/_/g, ' ')}
                <span className="text-teal font-medium">+{pts}</span>
              </span>
            ))
          : deal.signals.slice(0, 3).map(sig => (
              <span key={sig} className="label text-muted bg-cream px-2 py-0.5 rounded text-[9px]">{sig.replace(/_/g, ' ')}</span>
            ))
        }
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="label text-muted">{deal.owner_type}</span>
        <span suppressHydrationWarning className="mono text-muted text-xs">{new Date(deal.written_at).toLocaleDateString()}</span>
      </div>

      <div className="flex gap-2 border-t border-border pt-3">
        <Button variant="teal" size="xs" className="flex-1 justify-center" onClick={() => setAction('pursue')}>
          Pursue
        </Button>
        <Button variant="orange" size="xs" className="flex-1 justify-center" onClick={() => setAction('watch')}>
          Watch
        </Button>
        <Button variant="muted" size="xs" className="flex-1 justify-center" onClick={() => setAction('kill')}>
          Kill
        </Button>
      </div>
    </Card>
  )
}
