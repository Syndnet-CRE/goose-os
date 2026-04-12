'use client'
import { usePathname } from 'next/navigation'
import { Bell, ChevronDown, RefreshCw } from 'lucide-react'
import { useState } from 'react'

const routeTitles: Record<string, string> = {
  '/deal-pipeline': 'Deal Pipeline',
  '/agent-control': 'Agent Control',
  '/knowledge-base': 'Knowledge Base',
  '/research': 'Research',
  '/database': 'Database',
  '/communications': 'Communications',
  '/content': 'Content',
  '/calendar': 'Calendar',
  '/system': 'System Health',
  '/chat': 'Chat',
  '/': 'Dashboard',
}

export function TopBar() {
  const pathname = usePathname()
  const title = routeTitles[pathname] || 'Goose OS'
  const [model, setModel] = useState<'local' | 'cloud'>('local')

  return (
    <header className="fixed top-0 left-[240px] right-0 h-[56px] bg-cream border-b border-border z-30 flex items-center justify-between px-6">
      <span className="font-sans font-semibold text-sm text-dark">{title}</span>

      <div className="flex items-center gap-4">
        {/* Model switcher */}
        <div className="flex items-center gap-1 bg-white border border-border rounded px-2 py-1">
          <button
            onClick={() => setModel('local')}
            className={`label px-2 py-0.5 rounded transition-colors ${model === 'local' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}
          >
            Local: gemma3:4b
          </button>
          <span className="text-border">|</span>
          <button
            onClick={() => setModel('cloud')}
            className={`label px-2 py-0.5 rounded transition-colors ${model === 'cloud' ? 'bg-teal text-white' : 'text-muted hover:text-dark'}`}
          >
            Cloud: Claude Sonnet
          </button>
        </div>

        {/* Last sync */}
        <div className="flex items-center gap-1.5 text-muted">
          <RefreshCw size={11} />
          <span className="label">Synced 7:30 AM</span>
        </div>

        {/* Notification bell */}
        <button className="relative text-muted hover:text-dark transition-colors">
          <Bell size={16} />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-urgent rounded-full flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">3</span>
          </span>
        </button>
      </div>
    </header>
  )
}
