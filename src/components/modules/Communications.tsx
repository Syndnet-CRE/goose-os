'use client'
import { useState } from 'react'
import { mockEmailDrafts, mockSentEmails } from '@/lib/mock-data'
import { EmailDraft } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CheckCircle, Trash2, Edit2 } from 'lucide-react'

export function Communications() {
  const [drafts, setDrafts] = useState(mockEmailDrafts)
  const [approved, setApproved] = useState<string[]>([])

  const approveDraft = (id: string) => {
    setApproved(prev => [...prev, id])
    setTimeout(() => setDrafts(prev => prev.filter(d => d.id !== id)), 800)
  }
  const discardDraft = (id: string) => setDrafts(prev => prev.filter(d => d.id !== id))

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex items-center gap-6 pb-4 border-b border-border">
        <div>
          <div className="label text-muted">Drafts Pending</div>
          <div className="font-playfair font-bold text-3xl text-orange">{drafts.length}</div>
        </div>
        <div>
          <div className="label text-muted">Sent Today</div>
          <div className="font-playfair font-bold text-3xl text-teal">{mockSentEmails.length}</div>
        </div>
        <div>
          <div className="label text-muted">Agent</div>
          <div className="font-sans font-semibold text-dark">Email Agent</div>
        </div>
      </div>

      {/* Draft queue */}
      <div>
        <SectionLabel>Email Drafts — Awaiting Approval</SectionLabel>
        {drafts.length === 0 ? (
          <Card className="text-center py-12">
            <div className="body text-muted">No pending drafts</div>
          </Card>
        ) : (
          <div className="space-y-4">
            {drafts.map(draft => (
              <DraftCard
                key={draft.id}
                draft={draft}
                isApproving={approved.includes(draft.id)}
                onApprove={() => approveDraft(draft.id)}
                onDiscard={() => discardDraft(draft.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sent log */}
      <Card>
        <SectionLabel>Sent Log</SectionLabel>
        <div className="divide-y divide-border">
          {mockSentEmails.map(email => (
            <div key={email.id} className="py-3 flex items-center gap-4">
              <CheckCircle size={13} className="text-teal shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-sans text-dark truncate">{email.subject}</p>
                <p className="body text-xs truncate">{email.to}</p>
              </div>
              <span className="mono text-muted text-xs shrink-0">{new Date(email.sent_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function DraftCard({ draft, isApproving, onApprove, onDiscard }: {
  draft: EmailDraft; isApproving: boolean; onApprove: () => void; onDiscard: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  return (
    <Card className={isApproving ? 'border-teal opacity-60' : ''}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="orange">Draft</Badge>
            <span className="body text-xs">{draft.agent}</span>
          </div>
          <p className="font-sans font-semibold text-sm text-dark">{draft.subject}</p>
          <p className="body text-xs mt-0.5">To: {draft.to}</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="teal" size="xs" onClick={onApprove} disabled={isApproving}>
            <CheckCircle size={11} /> Approve
          </Button>
          <Button variant="outline" size="xs"><Edit2 size={11} /> Edit</Button>
          <Button variant="muted" size="xs" onClick={onDiscard}><Trash2 size={11} /></Button>
        </div>
      </div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="label text-muted mt-2 hover:text-dark transition-colors"
      >
        {expanded ? 'Hide body' : 'Preview body'}
      </button>
      {expanded && (
        <pre className="mt-3 text-xs font-sans text-dark bg-cream rounded p-3 whitespace-pre-wrap border border-border">
          {draft.body}
        </pre>
      )}
    </Card>
  )
}
