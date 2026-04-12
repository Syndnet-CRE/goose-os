'use client'
import { useState, useRef, useEffect } from 'react'
import { mockChatMessages, mockChromaStats } from '@/lib/mock-data'
import { ChatMessage } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Send, Bot, User, Info } from 'lucide-react'
import { clsx } from 'clsx'

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages)
  const [input, setInput] = useState('')
  const [model, setModel] = useState<'local' | 'cloud'>('local')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!input.trim()) return
    const userMsg: ChatMessage = {
      id: `msg${Date.now()}`, role: 'user', content: input,
      timestamp: new Date().toISOString()
    }
    const botMsg: ChatMessage = {
      id: `msg${Date.now() + 1}`, role: 'assistant',
      model: model === 'local' ? 'gemma3:4b' : 'claude-sonnet-4-6',
      content: `(${model === 'local' ? 'gemma3:4b' : 'Claude Sonnet'} — FastAPI backend not yet connected. Session 2 will wire live inference.)`,
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, userMsg, botMsg])
    setInput('')
  }

  const displayMessages = messages.filter(m => m.role !== 'system')
  const systemMsg = messages.find(m => m.role === 'system')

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
        <div className="flex items-center gap-2 text-muted">
          <Info size={12} />
          <span className="body text-xs">
            {mockChromaStats.total_chunks.toLocaleString()} chunks · {mockChromaStats.indexed_files} files · last sync 7:30 AM
          </span>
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
            className="flex-1 border border-border rounded-lg px-4 py-3 text-sm font-sans text-dark bg-white outline-none focus:border-teal transition-colors resize-none"
          />
          <Button variant="teal" size="md" onClick={send} className="h-[60px] px-5">
            <Send size={14} />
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
        <p className={clsx('mono text-xs mt-2', isUser ? 'text-white/40' : 'text-muted')}>
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}
