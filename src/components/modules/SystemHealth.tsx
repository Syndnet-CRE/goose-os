'use client'
import { useState, useEffect } from 'react'
import { mockServices, mockModels, mockCronJobs, mockResources } from '@/lib/mock-data'
import { CronJob, ServiceStatus } from '@/lib/types'
import { fetchSystemHealth, fetchCrons, ApiService, ApiModel, ApiCron } from '@/lib/api'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Play, RefreshCw } from 'lucide-react'

const statusColor: Record<ServiceStatus, string> = {
  up: 'bg-green-500', down: 'bg-urgent', degraded: 'bg-orange'
}
const statusBadge: Record<ServiceStatus, 'green' | 'red' | 'orange'> = {
  up: 'green', down: 'red', degraded: 'orange'
}
const cronStatusColor = { success: 'bg-teal', failed: 'bg-urgent', running: 'bg-green-500 animate-pulse', scheduled: 'bg-border' }

function ResourceBar({ label, pct, detail }: { label: string; pct: number; detail: string }) {
  const color = pct > 80 ? 'bg-urgent' : pct > 60 ? 'bg-orange' : 'bg-teal'
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="label text-muted">{label}</span>
        <span className="mono text-dark text-xs">{detail}</span>
      </div>
      <div className="h-3 bg-border rounded overflow-hidden">
        <div className={`${color} h-full rounded transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function apiCronToCronJob(c: ApiCron, i: number): CronJob {
  return {
    id:       c.name.toLowerCase().replace(/\s+/g, '-') || String(i),
    name:     c.name,
    schedule: c.schedule,
    last_run: '',
    next_run: '',
    status:   'scheduled',
    enabled:  true,
  }
}

export function SystemHealth() {
  const [services, setServices] = useState(mockServices)
  const [models, setModels] = useState(mockModels)
  const [crons, setCrons] = useState<CronJob[]>(mockCronJobs)
  const r = mockResources

  useEffect(() => {
    fetchSystemHealth().then(data => {
      if (data) {
        setServices(data.services.map(s => ({
          name:        s.name,
          status:      s.status,
          url:         s.url,
          response_ms: 0,
        })))
        setModels(data.models.map(m => ({
          name:           m.name,
          loaded:         m.loaded,
          vram_gb:        m.size_gb,
          requests_today: 0,
        })))
      }
    })
    fetchCrons().then(apiCrons => {
      if (apiCrons && apiCrons.length > 0) {
        setCrons(apiCrons.map(apiCronToCronJob))
      }
    })
  }, [])

  const toggleCron = (id: string) => setCrons(prev => prev.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c))
  const upCount = services.filter(s => s.status === 'up').length

  return (
    <div className="space-y-6">
      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <div className="label text-muted mb-1">Services Up</div>
          <div className="font-playfair font-bold text-3xl text-teal">{upCount}/{services.length}</div>
        </Card>
        <Card>
          <div className="label text-muted mb-1">Models Loaded</div>
          <div className="font-playfair font-bold text-3xl text-teal">{models.filter(m => m.loaded).length}/{models.length}</div>
        </Card>
        <Card>
          <div className="label text-muted mb-1">Cron Jobs Active</div>
          <div className="font-playfair font-bold text-3xl text-teal">{crons.filter(c => c.enabled).length}/{crons.length}</div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Services */}
        <Card>
          <SectionLabel>Service Status</SectionLabel>
          <div className="space-y-3">
            {services.map(s => (
              <div key={s.name} className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusColor[s.status]}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-sans font-medium text-dark">{s.name}</div>
                  <div className="mono text-muted text-xs">{s.url}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mono text-muted text-xs">{s.response_ms}ms</span>
                  <Badge variant={statusBadge[s.status]}>{s.status}</Badge>
                  <Button variant="ghost" size="xs"><RefreshCw size={11} /></Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Models + Resources */}
        <div className="space-y-4">
          <Card>
            <SectionLabel>Model Status</SectionLabel>
            <div className="space-y-3">
              {models.map(m => (
                <div key={m.name} className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${m.loaded ? 'bg-teal' : 'bg-border'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="mono text-sm text-dark">{m.name}</div>
                    <div className="body text-xs">{m.requests_today.toLocaleString()} req today</div>
                  </div>
                  {m.vram_gb > 0 && <span className="label text-muted">{m.vram_gb}GB VRAM</span>}
                  {m.vram_gb === 0 && <span className="label text-muted">API</span>}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Resources</SectionLabel>
            <div className="space-y-3">
              <ResourceBar label="CPU" pct={r.cpu_pct} detail={`${r.cpu_pct}%`} />
              <ResourceBar label="RAM" pct={r.ram_pct} detail={`${r.ram_used_gb} / ${r.ram_total_gb} GB`} />
              <ResourceBar label="Disk" pct={r.disk_pct} detail={`${r.disk_used_tb} / ${r.disk_total_tb} TB`} />
            </div>
          </Card>
        </div>
      </div>

      {/* Cron jobs */}
      <Card>
        <SectionLabel>Cron Jobs</SectionLabel>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                {['Job', 'Schedule', 'Last Run', 'Next Run', 'Status', 'Enabled', ''].map(h => (
                  <th key={h} className="label text-muted text-left pb-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {crons.map(c => (
                <tr key={c.id} className={`hover:bg-cream/50 transition-colors ${!c.enabled ? 'opacity-40' : ''}`}>
                  <td className="py-2.5 pr-4 font-sans font-medium text-dark">{c.name}</td>
                  <td className="py-2.5 pr-4 mono text-muted">{c.schedule}</td>
                  <td className="py-2.5 pr-4 mono text-muted">{new Date(c.last_run).toLocaleString()}</td>
                  <td className="py-2.5 pr-4 mono text-muted">{new Date(c.next_run).toLocaleString()}</td>
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${cronStatusColor[c.status]}`} />
                      <span className="text-muted">{c.status}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-4">
                    <button
                      onClick={() => toggleCron(c.id)}
                      className={`w-9 h-5 rounded-full relative transition-colors ${c.enabled ? 'bg-teal' : 'bg-border'}`}
                    >
                      <span className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-all ${c.enabled ? 'left-[18px]' : 'left-0.5'} shadow-sm`} />
                    </button>
                  </td>
                  <td className="py-2.5">
                    <Button variant="ghost" size="xs"><Play size={11} /> Run</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
