'use client'
import { useState, useEffect } from 'react'
import { mockAgents } from '@/lib/mock-data'
import { Agent, AgentStatus } from '@/lib/types'
import { fetchAgents, triggerAgent, ApiAgent } from '@/lib/api'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Play, Square, Plus, ChevronDown, ChevronUp, Pencil } from 'lucide-react'
import { clsx } from 'clsx'

const statusDot: Record<AgentStatus, string> = {
  idle: 'bg-border',
  running: 'bg-green-500 animate-pulse',
  error: 'bg-urgent',
}
const statusBadge: Record<AgentStatus, 'muted' | 'green' | 'red'> = {
  idle: 'muted', running: 'green', error: 'red'
}

function apiAgentToAgent(a: ApiAgent): Agent {
  return {
    id:                  a.id,
    name:                a.name,
    status:              a.status,
    last_run:            a.last_run || 'Never',
    files_written_today: a.files_written_today,
    errors_today:        a.errors_today,
    schedule:            a.schedule,
    config:              a.config || {},
    run_history:         [],
  }
}

export function AgentControl() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    fetchAgents().then(apiAgents => {
      if (apiAgents && apiAgents.length > 0) {
        setAgents(apiAgents.map(apiAgentToAgent))
      }
    })
  }, [])

  const running = agents.filter(a => a.status === 'running').length
  const errors = agents.filter(a => a.status === 'error').length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex items-center gap-6 pb-4 border-b border-border">
        <div>
          <div className="label text-muted">Total Agents</div>
          <div className="font-playfair font-bold text-3xl text-dark">{agents.length}</div>
        </div>
        <div>
          <div className="label text-muted">Running</div>
          <div className="font-playfair font-bold text-3xl text-teal">{running}</div>
        </div>
        <div>
          <div className="label text-muted">Errors</div>
          <div className="font-playfair font-bold text-3xl text-urgent">{errors}</div>
        </div>
        <Button variant="teal" size="md" className="ml-auto">
          <Plus size={13} /> Spawn Agent
        </Button>
      </div>

      {/* Agent grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {agents.map(agent => (
          <AgentCard
            key={agent.id}
            agent={agent}
            expanded={expanded === agent.id}
            onToggle={() => setExpanded(expanded === agent.id ? null : agent.id)}
          />
        ))}
      </div>
    </div>
  )
}

function AgentCard({ agent, expanded, onToggle }: { agent: Agent; expanded: boolean; onToggle: () => void }) {
  return (
    <Card className={clsx(agent.status === 'error' && 'border-urgent/40')}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-0.5 ${statusDot[agent.status]}`} />
          <div>
            <div className="font-sans font-semibold text-sm text-dark">{agent.name}</div>
            <div className="mono text-muted text-xs mt-0.5">{agent.schedule === 'manual' ? 'Manual trigger' : agent.schedule}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {agent.errors_today > 0 && (
            <Badge variant="red">{agent.errors_today} err</Badge>
          )}
          <Badge variant={statusBadge[agent.status]}>{agent.status}</Badge>
        </div>
      </div>

      <div className="flex items-center gap-6 mt-3 pt-3 border-t border-border text-xs text-muted">
        <div>
          <div className="label">Files today</div>
          <div className="font-sans font-semibold text-dark">{agent.files_written_today}</div>
        </div>
        <div>
          <div className="label">Last run</div>
          <div className="mono">{new Date(agent.last_run).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      </div>

      <div className="flex gap-2 mt-3 pt-3 border-t border-border">
        <Button variant="teal" size="xs"><Play size={11} /> Run Now</Button>
        {agent.status === 'running' && <Button variant="urgent" size="xs"><Square size={11} /> Stop</Button>}
        <Button variant="outline" size="xs"><Plus size={11} /> Spawn</Button>
        <button onClick={onToggle} className="ml-auto text-muted hover:text-dark transition-colors">
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-border space-y-4">
          {/* Run history */}
          <div>
            <SectionLabel>Recent Runs</SectionLabel>
            <div className="space-y-1.5">
              {agent.run_history.slice(0, 5).map((run, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <span className={`w-1.5 h-1.5 rounded-full ${run.status === 'error' ? 'bg-urgent' : 'bg-teal'}`} />
                  <span className="mono text-muted w-32">{new Date(run.run_at).toLocaleDateString()}</span>
                  <span className="text-dark">{run.duration_s}s</span>
                  <span className="text-muted">{run.files_written} files</span>
                  {run.errors > 0 && <span className="text-urgent">{run.errors} err</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Config */}
          <div>
            <SectionLabel>Config</SectionLabel>
            <div className="space-y-1.5">
              {Object.entries(agent.config).map(([k, v]) => (
                <div key={k} className="flex items-center gap-3 text-xs">
                  <span className="mono text-muted w-36 shrink-0">{k}</span>
                  <span className="mono text-dark flex-1 truncate">{v}</span>
                  <button className="text-muted hover:text-dark"><Pencil size={11} /></button>
                </div>
              ))}
            </div>
          </div>

          {/* Sandbox toggle */}
          <div className="flex items-center gap-3 pt-2 border-t border-border">
            <span className="label text-muted">Sandbox Mode</span>
            <div className="w-8 h-4 bg-border rounded-full relative cursor-pointer">
              <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 left-0.5 shadow" />
            </div>
            <span className="body text-xs">Off — writes to live vault</span>
          </div>
        </div>
      )}
    </Card>
  )
}
