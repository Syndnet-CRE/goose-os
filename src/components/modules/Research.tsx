'use client'
import { useState, useEffect } from 'react'
import { ResearchStatus, ResearchTopic } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Plus, ExternalLink } from 'lucide-react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

const statusVariant: Record<ResearchStatus, 'muted' | 'green' | 'red' | 'orange'> = {
  queued: 'muted', running: 'orange', complete: 'green', failed: 'red'
}

const MOCK_FALLBACK: ResearchTopic[] = []

export function Research() {
  const [newTopic, setNewTopic] = useState('')
  const [model, setModel] = useState<'local' | 'cloud'>('local')
  const [instances, setInstances] = useState(1)
  const [topics, setTopics] = useState<ResearchTopic[]>([])
  const [researchAgent, setResearchAgent] = useState<{ status: string; last_run: string } | null>(null)

  useEffect(() => {
    // Fetch agents to find research-related ones
    fetch(`${API_BASE}/api/agents`)
      .then(r => r.json())
      .then((agents: { name: string; status: string; last_run: string }[]) => {
        const ra = agents.find(a => a.name?.toLowerCase().includes('research') || a.name?.toLowerCase().includes('briefer'))
        if (ra) setResearchAgent({ status: ra.status, last_run: ra.last_run })
      })
      .catch(() => null)

    // Fetch recent logs for research activity
    fetch(`${API_BASE}/api/system/logs`)
      .then(r => r.json())
      .catch(() => null)
  }, [])

  const addTopic = () => {
    if (!newTopic.trim()) return
    setTopics(prev => [{
      id: `r${Date.now()}`, topic: newTopic, status: 'queued', agent: 'Research Agent',
      started_at: new Date().toISOString()
    }, ...prev])
    setNewTopic('')
  }

  const completed = topics.filter(t => t.status === 'complete')

  return (
    <div className="space-y-6">
      {/* Agent status */}
      {researchAgent && (
        <Card>
          <div className="flex items-center gap-4">
            <div>
              <div className="label text-muted">Research Agent</div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`w-2 h-2 rounded-full ${researchAgent.status === 'running' ? 'bg-orange animate-pulse' : researchAgent.status === 'idle' ? 'bg-teal' : 'bg-muted'}`} />
                <span className="font-sans text-sm text-dark capitalize">{researchAgent.status}</span>
              </div>
            </div>
            {researchAgent.last_run && (
              <div>
                <div className="label text-muted">Last Run</div>
                <div className="mono text-sm text-dark">{researchAgent.last_run}</div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Spawn controls */}
      <Card>
        <SectionLabel>Research Spawn Controls</SectionLabel>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="label text-muted">Instances</span>
            <input type="number" value={instances} min={1} max={5}
              onChange={e => setInstances(+e.target.value)}
              className="mono border border-border rounded px-2 py-1 w-16 text-sm text-dark bg-white outline-none" />
          </div>
          <div className="flex items-center gap-1 bg-white border border-border rounded p-1">
            <button onClick={() => setModel('local')}
              className={`label px-3 py-1 rounded ${model === 'local' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}>
              Local: gemma3:4b
            </button>
            <button onClick={() => setModel('cloud')}
              className={`label px-3 py-1 rounded ${model === 'cloud' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}>
              Cloud: Claude Sonnet
            </button>
          </div>
          <Button variant="teal" size="md">Launch {instances} Instance{instances > 1 ? 's' : ''}</Button>
        </div>
      </Card>

      {/* Topic queue input */}
      <Card>
        <SectionLabel>Add Research Topic</SectionLabel>
        <div className="flex gap-3">
          <input
            value={newTopic}
            onChange={e => setNewTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTopic()}
            placeholder="e.g. Self-storage cap rate trends Phoenix metro Q2 2026"
            className="flex-1 border border-border rounded px-3 py-2 text-sm font-sans text-dark bg-white outline-none focus:border-teal transition-colors"
          />
          <Button variant="teal" size="md" onClick={addTopic}>
            <Plus size={13} /> Queue
          </Button>
        </div>
      </Card>

      {/* Topic list */}
      <Card>
        <SectionLabel>Research Queue ({topics.length})</SectionLabel>
        {topics.length === 0 ? (
          <p className="body text-sm text-muted">No topics queued. Add one above.</p>
        ) : (
          <div className="space-y-2">
            {topics.map(topic => (
              <TopicRow key={topic.id} topic={topic} />
            ))}
          </div>
        )}
      </Card>

      {/* Completed outputs */}
      {completed.length > 0 && (
        <Card>
          <SectionLabel>Completed Research Files</SectionLabel>
          <div className="divide-y divide-border">
            {completed.map(t => (
              <div key={t.id} className="py-3 flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-sm font-sans font-medium text-dark">{t.output_file}</p>
                  <p className="body text-xs mt-0.5">{t.topic}</p>
                </div>
                <span className="mono text-muted text-xs">{t.word_count?.toLocaleString()} words</span>
                <button className="text-muted hover:text-teal transition-colors">
                  <ExternalLink size={13} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

function TopicRow({ topic }: { topic: ResearchTopic }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border last:border-0">
      <Badge variant={statusVariant[topic.status]}>{topic.status}</Badge>
      <span className="flex-1 text-sm font-sans text-dark">{topic.topic}</span>
      <span className="label text-muted">{topic.agent}</span>
      {topic.status === 'running' && (
        <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
      )}
    </div>
  )
}
