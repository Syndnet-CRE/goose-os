'use client'
import { useState } from 'react'
import { mockResearchTopics } from '@/lib/mock-data'
import { ResearchStatus, ResearchTopic } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Plus, ExternalLink } from 'lucide-react'

const statusVariant: Record<ResearchStatus, 'muted' | 'green' | 'red' | 'orange'> = {
  queued: 'muted', running: 'orange', complete: 'green', failed: 'red'
}

export function Research() {
  const [newTopic, setNewTopic] = useState('')
  const [model, setModel] = useState<'local' | 'cloud'>('local')
  const [instances, setInstances] = useState(1)
  const [topics, setTopics] = useState(mockResearchTopics)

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
        <div className="space-y-2">
          {topics.map(topic => (
            <TopicRow key={topic.id} topic={topic} />
          ))}
        </div>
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
