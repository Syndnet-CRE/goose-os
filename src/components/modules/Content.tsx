'use client'
import { useState, useEffect } from 'react'
import { mockContentItems } from '@/lib/mock-data'
import { ContentItem, ContentStatus } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CheckCircle, Edit2, ExternalLink } from 'lucide-react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

const statusVariant: Record<ContentStatus, 'orange' | 'blue' | 'green'> = {
  draft: 'orange', staged: 'blue', published: 'green'
}

interface AgentInfo {
  name: string
  status: string
  last_run: string
  built: boolean
}

export function Content() {
  const [items, setItems] = useState(mockContentItems)
  const [brieferAgent, setBrieferAgent] = useState<AgentInfo | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/agents`)
      .then(r => r.json())
      .then((agents: AgentInfo[]) => {
        const briefer = agents.find(a => a.name?.toLowerCase().includes('briefer'))
        if (briefer) setBrieferAgent(briefer)
      })
      .catch(() => null)
  }, [])

  const approve = (id: string) => setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'published' as const } : i))

  const drafted = items.filter(i => i.status === 'draft').length
  const staged = items.filter(i => i.status === 'staged').length
  const published = items.filter(i => i.status === 'published').length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card><div className="label text-muted mb-1">Draft</div><div className="font-playfair font-bold text-3xl text-orange">{drafted}</div></Card>
        <Card><div className="label text-muted mb-1">Staged</div><div className="font-playfair font-bold text-3xl text-blue">{staged}</div></Card>
        <Card><div className="label text-muted mb-1">Published</div><div className="font-playfair font-bold text-3xl text-teal">{published}</div></Card>
      </div>

      {/* Briefer agent status */}
      {brieferAgent && (
        <Card>
          <SectionLabel>Briefer Agent</SectionLabel>
          <div className="flex items-center gap-6">
            <div>
              <div className="label text-muted">Status</div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`w-2 h-2 rounded-full ${brieferAgent.status === 'running' ? 'bg-orange animate-pulse' : brieferAgent.built ? 'bg-teal' : 'bg-muted'}`} />
                <span className="font-sans text-sm text-dark capitalize">{brieferAgent.built ? brieferAgent.status : 'not built'}</span>
              </div>
            </div>
            {brieferAgent.last_run && (
              <div>
                <div className="label text-muted">Last Run</div>
                <div className="mono text-sm text-dark">{brieferAgent.last_run}</div>
              </div>
            )}
            {!brieferAgent.built && (
              <Badge variant="muted">Agent not yet built — Session 4</Badge>
            )}
          </div>
        </Card>
      )}

      {/* Pipeline */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <SectionLabel className="mb-0 border-0 pb-0">Content Pipeline</SectionLabel>
          <Badge variant="teal">Beehiiv</Badge>
        </div>
        <div className="space-y-3">
          {items.map(item => (
            <ContentCard key={item.id} item={item} onApprove={() => approve(item.id)} />
          ))}
        </div>
      </Card>
    </div>
  )
}

function ContentCard({ item, onApprove }: { item: ContentItem; onApprove: () => void }) {
  return (
    <div className={`border border-border rounded-lg p-4 ${item.status === 'published' ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
            <Badge variant="teal">{item.platform}</Badge>
          </div>
          <p className="font-playfair font-bold text-base text-dark leading-tight">{item.title}</p>
          <p className="body text-xs mt-1">Source: {item.source_file}</p>
          <div className="flex items-center gap-3 mt-1">
            <span className="mono text-muted text-xs">{item.word_count.toLocaleString()} words</span>
            <span className="mono text-muted text-xs">{new Date(item.created_at).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          {item.status !== 'published' && (
            <>
              <Button variant="teal" size="xs" onClick={onApprove}>
                <CheckCircle size={11} /> Approve
              </Button>
              <Button variant="outline" size="xs"><Edit2 size={11} /> Edit</Button>
            </>
          )}
          {item.status === 'published' && (
            <Button variant="ghost" size="xs"><ExternalLink size={11} /> View</Button>
          )}
        </div>
      </div>
    </div>
  )
}
