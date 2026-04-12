'use client'
import { useState, useRef, useEffect } from 'react'
import { mockChatMessages } from '@/lib/mock-data'
import { ChatMessage } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { Send, Bot, User, Info, Loader2 } from 'lucide-react'
import { clsx } from 'clsx'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [model, setModel] = useState<'local' | 'cloud'>('local')
  const [loading, setLoading] = useState(false)
  const [knowledgeStats, setKnowledgeStats] = useState<{ total_chunks: number; total_files: number; last_sync: string } | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/knowledge/stats`)
      .then(r => r.json())
      .then(data => setKnowledgeStats(data))
      .catch(() => null)
  }, [])

  useEffect(() => {
    fetch(`${API_BASE}/api/chat/history`)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setMessages(data)
        }
      })
      .catch(() => null)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg: ChatMessage = {
      id: `msg${Date.now()}`, role: 'user', content: input,
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const selectedModel = model === 'local' ? 'gemma3:4b' : 'claude-sonnet-4-6'
    try {
      const res = await fetch(`${API_BASE}/api/chat/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content, model: selectedModel }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const botMsg: ChatMessage = {
        id: `msg${Date.now() + 1}`, role: 'assistant',
        model: data.model || selectedModel,
        content: data.response || '(empty response)',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, botMsg])
    } catch (err) {
      const errMsg: ChatMessage = {
        id: `msg${Date.now() + 1}`, role: 'assistant',
        model: selectedModel,
        content: `Error: Could not reach backend. Is goose-os-api running on port 4001? (${err})`,
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, errMsg])
    } finally {
      setLoading(false)
    }
  }

  const displayMessages = messages.filter(m => m.role !== 'system')
  const systemMsg = messages.find(m => m.role === 'system')

  const statsLine = knowledgeStats === null ? null : (() => {
    const chunks = knowledgeStats.total_chunks > 0 ? knowledgeStats.total_chunks.toLocaleString() : '—'
    const files = knowledgeStats.total_files
    const sync = knowledgeStats.last_sync
      ? new Date(knowledgeStats.last_sync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : '—'
    return `${chunks} chunks · ${files} files · last sync ${sync}`
  })()

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-h-[900px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
        <div className="flex items-center gap-1 bg-white border border-border rounded p-1">
          <button onClick={() => setModel('local')}
            className={`label px-3 py-1 rounded transition-colors ${model === 'local' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}>
            Local: gemma3:4b
          </button>
          <button onClick={() => setModel('cloud')}
            className={`label px-3 py-1 rounded transition-colors ${model === 'cloud' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}>
            Cloud: Claude Sonnet
          </button>
        </div>
        <div className="flex items-center gap-3">
          {statsLine !== null && (
            <div className="flex items-center gap-2 text-muted">
              <Info size={12} />
              <span className="body text-xs">{statsLine}</span>
            </div>
          )}
          <button
            onClick={() => {
              fetch(`${API_BASE}/api/chat/history`, { method: 'DELETE' }).catch(() => null)
              setMessages([])
            }}
            className="label text-xs text-muted hover:text-urgent transition-colors px-2 py-1 border border-border rounded"
          >
            Clear History
          </button>
        </div>
      </div>

      {/* System context */}
      {systemMsg && (
        <div className="flex items-start gap-2 mb-4 bg-teal/5 border border-teal/20 rounded-lg p-3">
          <span className="w-5 h-5 rounded-full bg-teal/20 flex items-center justify-center shrink-0 mt-0.5">
            <Bot size={11} className="text-teal" />
          </span>
          <p className="mono text-xs text-teal">{systemMsg.content}</p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {displayMessages.map(msg => (
          <MessageBubble key={msg.id} msg={msg} />
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-teal flex items-center justify-center shrink-0">
              <Bot size={13} className="text-white" />
            </div>
            <div className="bg-white border border-border rounded-xl px-4 py-3 flex items-center gap-2">
              <Loader2 size={14} className="text-muted animate-spin" />
              <span className="text-sm font-sans text-muted">Thinking…</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="pt-4 border-t border-border mt-4">
        <div className="flex gap-3 items-end">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder="Ask Goose anything about your deals, vault, or system..."
            rows={2}
            disabled={loading}
            className="flex-1 border border-border rounded-lg px-4 py-3 text-sm font-sans text-dark bg-white outline-none focus:border-teal transition-colors resize-none disabled:opacity-50"
          />
          <Button variant="teal" size="md" onClick={send} className="h-[60px] px-5" disabled={loading}>
            {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </Button>
        </div>
        <p className="body text-xs mt-2 text-center">
          {model === 'local' ? 'Running gemma3:4b locally via Ollama' : 'Using Claude Sonnet via OpenRouter API'}
          · Shift+Enter for newline
        </p>
      </div>
    </div>
  )
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user'
  return (
    <div className={clsx('flex gap-3', isUser && 'flex-row-reverse')}>
      <div className={clsx(
        'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
        isUser ? 'bg-dark' : 'bg-teal'
      )}>
        {isUser ? <User size={13} className="text-white" /> : <Bot size={13} className="text-white" />}
      </div>
      <div className={clsx(
        'max-w-[75%] rounded-xl px-4 py-3 text-sm font-sans',
        isUser ? 'bg-dark text-white' : 'bg-white border border-border text-dark'
      )}>
        {msg.model && msg.role === 'assistant' && (
          <div className="label text-muted mb-1.5">{msg.model}</div>
        )}
        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
        <p suppressHydrationWarning className={clsx('mono text-xs mt-2', isUser ? 'text-white/40' : 'text-muted')}>
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}
