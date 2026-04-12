'use client'
import { useState, useEffect } from 'react'
import { mockCalendarEvents, mockMeetingRequests } from '@/lib/mock-data'
import { CalendarEvent } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CheckCircle, X, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { clsx } from 'clsx'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const typeColors: Record<CalendarEvent['type'], string> = {
  meeting: 'bg-teal/20 text-teal border-teal/30',
  task: 'bg-blue/10 text-blue border-blue/20',
  reminder: 'bg-orange/10 text-orange border-orange/20',
  'follow-up': 'bg-purple/10 text-purple border-purple/20',
}

interface ServiceStatus {
  name: string
  status: 'up' | 'down' | 'degraded'
}

export function Calendar() {
  const [month, setMonth] = useState(3) // April = 3
  const [year] = useState(2026)
  const [requests, setRequests] = useState(mockMeetingRequests)
  const [n8nStatus, setN8nStatus] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/system/health`)
      .then(r => r.json())
      .then((data: { services: ServiceStatus[] }) => {
        const n8n = data.services?.find((s: ServiceStatus) => s.name === 'n8n')
        if (n8n) setN8nStatus(n8n.status)
      })
      .catch(() => null)
  }, [])

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) => i < firstDay ? null : i - firstDay + 1)

  const today = 12
  const upcoming = mockCalendarEvents.filter(e => {
    const d = new Date(e.date)
    const now = new Date('2026-04-12')
    return d >= now
  }).slice(0, 6)

  return (
    <div className="space-y-6">
      {/* n8n integration note */}
      {n8nStatus !== null && (
        <Card>
          <div className="flex items-center gap-4">
            <div>
              <div className="label text-muted">n8n Automation</div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`w-2 h-2 rounded-full ${n8nStatus === 'up' ? 'bg-teal' : 'bg-muted'}`} />
                <span className="font-sans text-sm text-dark capitalize">{n8nStatus}</span>
              </div>
            </div>
            <p className="body text-xs text-muted">
              Live calendar sync requires n8n Google Calendar node. n8n is {n8nStatus === 'up' ? 'running at localhost:5678 — wire the Calendar webhook to enable live events.' : 'offline. Start Docker services first.'}
            </p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Month view */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setMonth(m => Math.max(0, m - 1))} className="text-muted hover:text-dark"><ChevronLeft size={16} /></button>
            <span className="h2 font-playfair">{MONTHS[month]} {year}</span>
            <button onClick={() => setMonth(m => Math.min(11, m + 1))} className="text-muted hover:text-dark"><ChevronRight size={16} /></button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 mb-2">
            {DAYS.map(d => <div key={d} className="label text-muted text-center py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((day, i) => {
              const hasEvent = day ? mockCalendarEvents.some(e => new Date(e.date).getDate() === day) : false
              return (
                <div key={i} className={clsx(
                  'aspect-square flex flex-col items-center justify-center rounded text-xs font-sans relative',
                  day === today ? 'bg-teal text-white font-semibold' : day ? 'hover:bg-border cursor-pointer text-dark' : ''
                )}>
                  {day || ''}
                  {hasEvent && day !== today && (
                    <span className="w-1 h-1 rounded-full bg-teal absolute bottom-1" />
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        {/* Upcoming + meeting requests */}
        <div className="space-y-4">
          <Card>
            <SectionLabel>Upcoming (7 days)</SectionLabel>
            <div className="space-y-2">
              {upcoming.map(ev => (
                <div key={ev.id} className={`border rounded px-3 py-2 text-xs ${typeColors[ev.type]}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-semibold text-inherit">{ev.title}</span>
                    <span className="mono opacity-70">{ev.time}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 opacity-70">
                    <span>{new Date(ev.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    {ev.duration_min > 0 && <span>{ev.duration_min}min</span>}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionLabel>Meeting Requests ({requests.length})</SectionLabel>
            {requests.length === 0 ? (
              <p className="body text-sm">No pending requests</p>
            ) : (
              <div className="space-y-3">
                {requests.map(req => (
                  <div key={req.id} className="border border-border rounded p-3">
                    <p className="text-sm font-sans font-medium text-dark">{req.subject}</p>
                    <p className="body text-xs mt-0.5">{req.from}</p>
                    <p className="mono text-xs text-muted mt-1">{req.proposed_date} at {req.proposed_time} · {req.duration_min}min</p>
                    <div className="flex gap-2 mt-2">
                      <Button variant="teal" size="xs" onClick={() => setRequests(r => r.filter(x => x.id !== req.id))}>
                        <CheckCircle size={11} /> Accept
                      </Button>
                      <Button variant="muted" size="xs" onClick={() => setRequests(r => r.filter(x => x.id !== req.id))}>
                        <X size={11} /> Decline
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Create event */}
      <Card>
        <SectionLabel>Create Event</SectionLabel>
        <div className="grid grid-cols-4 gap-3">
          <input placeholder="Event title" className="col-span-2 border border-border rounded px-3 py-2 text-sm font-sans text-dark bg-white outline-none focus:border-teal" />
          <input type="date" defaultValue="2026-04-12" className="border border-border rounded px-3 py-2 text-sm mono text-dark bg-white outline-none focus:border-teal" />
          <input type="time" defaultValue="10:00" className="border border-border rounded px-3 py-2 text-sm mono text-dark bg-white outline-none focus:border-teal" />
        </div>
        <div className="flex justify-end mt-3">
          <Button variant="teal" size="md"><Plus size={13} /> Create Event</Button>
        </div>
      </Card>
    </div>
  )
}
