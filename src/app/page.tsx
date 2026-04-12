import { Shell } from '@/components/layout/Shell'
import { mockDeals, mockAgents, mockChromaStats, mockServices } from '@/lib/mock-data'
import { StatCell } from '@/components/ui/StatCell'
import { Card } from '@/components/ui/Card'
import Link from 'next/link'

export default function HomePage() {
  const urgent = mockDeals.filter(d => d.tier === 'urgent').length
  const running = mockAgents.filter(a => a.status === 'running').length
  const errors = mockAgents.filter(a => a.status === 'error').length
  const servicesUp = mockServices.filter(s => s.status === 'up').length

  return (
    <Shell>
      <div className="space-y-6">
        <div>
          <h1 className="h1 font-playfair text-dark">Good morning, Brady.</h1>
          <p className="body mt-1">Sunday, April 12, 2026 · Goose OS v0.1</p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <Link href="/deal-pipeline">
            <Card className="hover:border-teal transition-colors cursor-pointer">
              <StatCell label="Urgent Deals" value={urgent} sub="score 12+" accent="urgent" />
            </Card>
          </Link>
          <Link href="/agent-control">
            <Card className="hover:border-teal transition-colors cursor-pointer">
              <StatCell label="Agents Running" value={running} sub={`${errors} errors`} accent="teal" />
            </Card>
          </Link>
          <Link href="/knowledge-base">
            <Card className="hover:border-teal transition-colors cursor-pointer">
              <StatCell label="Vault Chunks" value={mockChromaStats.total_chunks.toLocaleString()} sub="ChromaDB indexed" accent="blue" />
            </Card>
          </Link>
          <Link href="/system">
            <Card className="hover:border-teal transition-colors cursor-pointer">
              <StatCell label="Services" value={`${servicesUp}/${mockServices.length}`} sub="all systems" accent="teal" />
            </Card>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Card>
            <div className="label text-muted mb-3">Top Urgent Deals</div>
            <div className="space-y-3">
              {mockDeals.filter(d => d.tier === 'urgent').map(deal => (
                <div key={deal.id} className="flex items-center gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                  <span className="font-playfair font-bold text-2xl text-urgent w-8">{deal.score}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-dark truncate">{deal.address}</p>
                    <p className="body text-xs">{deal.asset_class.replace('-', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="label text-muted mb-3">Agent Status</div>
            <div className="space-y-3">
              {mockAgents.map(a => (
                <div key={a.id} className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${a.status === 'running' ? 'bg-green-500 animate-pulse' : a.status === 'error' ? 'bg-urgent' : 'bg-border'}`} />
                  <span className="text-sm font-sans text-dark flex-1">{a.name}</span>
                  <span className="label text-muted">{a.status}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Shell>
  )
}
