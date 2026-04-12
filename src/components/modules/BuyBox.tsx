'use client'
import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CheckCircle, AlertCircle, Loader2, Save } from 'lucide-react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

// Human-readable signal names and descriptions
const SIGNAL_META: Record<string, { label: string; description: string }> = {
  foreclosure:      { label: 'Active Foreclosure',  description: 'NOD filed or auction date within 90 days' },
  tax_delinquent:   { label: 'Tax Delinquency',     description: 'Property taxes past due, any amount' },
  maturing_debt:    { label: 'Maturing Debt',        description: 'Loan maturing within 24 months' },
  long_hold:        { label: 'Long Hold Period',     description: 'Same owner for 10+ years' },
  absentee_owner:   { label: 'Absentee Owner',       description: 'Owner mailing address differs from property address' },
  stale_listing:    { label: 'Stale Listing',        description: 'Listed for 180+ days without sale' },
  probate_estate:   { label: 'Probate / Estate',     description: 'Owner deceased, estate in probate, or trust dissolution' },
  mom_pop:          { label: 'Mom-and-Pop Operator', description: 'Individual or single-asset LLC — not institutional' },
  below_market:     { label: 'Below-Market Pricing', description: 'Property priced 15%+ below comparable market rates' },
  code_violations:  { label: 'Code Violations',      description: 'Active violations or evidence of neglected maintenance' },
  high_ltv:         { label: 'High LTV',             description: 'Outstanding mortgage exceeds 80% of estimated value' },
  ownership_dispute:{ label: 'Ownership Dispute',    description: 'Active litigation — partition, partnership dispute, divorce' },
  sba_default:      { label: 'SBA Loan Default',     description: 'SBA-backed loan in default. Common for gas stations.' },
  vacancy:          { label: 'High Vacancy',         description: 'Visible vacancy exceeding 30% multifamily / 40% commercial' },
}

const ASSET_CLASS_META: Record<string, { label: string }> = {
  self_storage:  { label: 'Self-Storage' },
  multifamily:   { label: 'Multifamily' },
  truck_stop:    { label: 'Truck Stop' },
  gas_station:   { label: 'Gas Station' },
  land:          { label: 'Land' },
}

interface Signal {
  id: string
  label: string
  weight: number
  description?: string
  active?: boolean
}

interface Scoring {
  threshold_surface: number
  threshold_priority: number
  threshold_urgent: number
  [key: string]: unknown
}

interface AssetClass {
  label: string
  price_min: number
  price_max: number
  signals_required: number
  [key: string]: unknown
}

export function BuyBox() {
  const [scoring, setScoring] = useState<Scoring | null>(null)
  const [signals, setSignals] = useState<Signal[]>([])
  const [assetClasses, setAssetClasses] = useState<Record<string, AssetClass>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/buybox`)
      .then(r => r.json())
      .then(data => {
        // Scoring
        if (data.scoring) {
          setScoring(data.scoring)
        }
        // Signals — merge with human-readable meta
        if (Array.isArray(data.distress_signals)) {
          setSignals(data.distress_signals.map((s: Signal) => ({
            ...s,
            active: s.active !== false, // default true
          })))
        }
        // Asset classes
        if (data.asset_classes) {
          setAssetClasses(data.asset_classes)
        }
      })
      .catch(() => setToast({ type: 'error', msg: 'Failed to load buy-box.yaml — is API running?' }))
      .finally(() => setLoading(false))
  }, [])

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 4000)
  }

  const save = async () => {
    setSaving(true)
    try {
      const res = await fetch(`${API_BASE}/api/buybox`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scoring,
          distress_signals: signals,
          asset_classes: assetClasses,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: res.statusText }))
        throw new Error(err.detail || 'Save failed')
      }
      showToast('success', 'Saved — changes take effect on next Hunter run (6am daily)')
    } catch (e: unknown) {
      showToast('error', `Save failed: ${e instanceof Error ? e.message : String(e)}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40 gap-2 text-muted">
        <Loader2 size={16} className="animate-spin" />
        <span className="body">Loading buy box…</span>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Toast */}
      {toast && (
        <div className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm ${
          toast.type === 'success'
            ? 'bg-teal/5 border-teal/30 text-teal'
            : 'bg-urgent/5 border-urgent/30 text-urgent'
        }`}>
          {toast.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
          {toast.msg}
        </div>
      )}

      {/* Score Thresholds */}
      {scoring && (
        <Card>
          <SectionLabel>Score Thresholds</SectionLabel>
          <div className="grid grid-cols-3 gap-6">
            {([
              { key: 'threshold_surface',  label: 'Surface',  accent: 'text-teal',   desc: 'Added to watch list' },
              { key: 'threshold_priority', label: 'Priority', accent: 'text-orange',  desc: 'Flagged for review' },
              { key: 'threshold_urgent',   label: 'Urgent',   accent: 'text-urgent',  desc: 'Telegram alert sent' },
            ] as const).map(({ key, label, accent, desc }) => (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`label font-medium ${accent}`}>{label}</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={scoring[key] as number}
                    onChange={e => setScoring(prev => prev ? { ...prev, [key]: +e.target.value } : prev)}
                    className="mono text-sm w-16 border border-border rounded px-2 py-1 text-dark bg-white outline-none focus:border-teal"
                  />
                </div>
                <p className="body text-xs text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Distress Signals */}
      <Card>
        <SectionLabel>Distress Signals</SectionLabel>
        <div className="space-y-1">
          {/* Header */}
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-3 pb-2 border-b border-border">
            <span className="label text-muted text-xs">Signal</span>
            <span className="label text-muted text-xs w-20 text-center">Weight (1-10)</span>
            <span className="label text-muted text-xs w-12 text-center">Active</span>
          </div>

          {signals.map((sig, idx) => {
            const meta = SIGNAL_META[sig.id] || { label: sig.id, description: '' }
            return (
              <div key={sig.id} className="grid grid-cols-[1fr_auto_auto] gap-3 py-2.5 border-b border-border last:border-0 items-start">
                <div>
                  <p className="body text-sm font-medium text-dark">{meta.label}</p>
                  <p className="body text-xs text-muted mt-0.5">{meta.description || sig.description || ''}</p>
                </div>
                <div className="flex items-center justify-center w-20 pt-0.5">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={sig.weight}
                    onChange={e => {
                      const v = Math.max(1, Math.min(10, +e.target.value))
                      setSignals(prev => prev.map((s, i) => i === idx ? { ...s, weight: v } : s))
                    }}
                    className="mono text-sm w-14 border border-border rounded px-2 py-1 text-dark bg-white outline-none focus:border-teal text-center"
                  />
                </div>
                <div className="flex items-center justify-center w-12 pt-1">
                  <button
                    onClick={() => setSignals(prev => prev.map((s, i) => i === idx ? { ...s, active: !s.active } : s))}
                    className={`w-8 h-4 rounded-full transition-colors relative ${sig.active ? 'bg-teal' : 'bg-border'}`}
                  >
                    <span className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${sig.active ? 'translate-x-4' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Asset Classes */}
      <Card>
        <SectionLabel>Asset Classes</SectionLabel>
        <div className="space-y-4">
          {Object.entries(assetClasses).map(([key, ac]) => {
            const meta = ASSET_CLASS_META[key] || { label: key }
            return (
              <div key={key} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="body font-medium text-dark">{ac.label || meta.label}</span>
                  <span className="label text-xs text-muted">{key}</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="label text-muted text-xs block mb-1">Min Price</label>
                    <input
                      type="number"
                      value={ac.price_min || 0}
                      onChange={e => setAssetClasses(prev => ({
                        ...prev,
                        [key]: { ...prev[key], price_min: +e.target.value }
                      }))}
                      className="mono text-sm w-full border border-border rounded px-2 py-1 text-dark bg-white outline-none focus:border-teal"
                    />
                  </div>
                  <div>
                    <label className="label text-muted text-xs block mb-1">Max Price</label>
                    <input
                      type="number"
                      value={ac.price_max || 0}
                      onChange={e => setAssetClasses(prev => ({
                        ...prev,
                        [key]: { ...prev[key], price_max: +e.target.value }
                      }))}
                      className="mono text-sm w-full border border-border rounded px-2 py-1 text-dark bg-white outline-none focus:border-teal"
                    />
                  </div>
                  <div>
                    <label className="label text-muted text-xs block mb-1">Min Signals</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={ac.signals_required || 1}
                      onChange={e => setAssetClasses(prev => ({
                        ...prev,
                        [key]: { ...prev[key], signals_required: +e.target.value }
                      }))}
                      className="mono text-sm w-full border border-border rounded px-2 py-1 text-dark bg-white outline-none focus:border-teal"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Save */}
      <div className="flex items-center justify-between">
        <p className="body text-sm text-muted">
          Changes take effect on next Hunter run (6am daily)
        </p>
        <Button variant="teal" size="md" onClick={save} disabled={saving} className="flex items-center gap-2">
          {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? 'Saving…' : 'Save Buy Box'}
        </Button>
      </div>
    </div>
  )
}
