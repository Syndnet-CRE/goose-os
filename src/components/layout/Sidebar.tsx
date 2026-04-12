'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Target, Bot, BookOpen, Search, Database,
  Mail, FileText, Calendar, Activity, MessageSquare, Sliders
} from 'lucide-react'
import { clsx } from 'clsx'

const navItems = [
  { label: 'Deal Pipeline', href: '/deal-pipeline', icon: Target },
  { label: 'Buy Box',       href: '/buy-box',       icon: Sliders },
  { label: 'Agent Control', href: '/agent-control', icon: Bot },
  { label: 'Knowledge Base', href: '/knowledge-base', icon: BookOpen },
  { label: 'Research', href: '/research', icon: Search },
  { label: 'Database', href: '/database', icon: Database },
  { label: 'Communications', href: '/communications', icon: Mail },
  { label: 'Content', href: '/content', icon: FileText },
  { label: 'Calendar', href: '/calendar', icon: Calendar },
  { label: 'System Health', href: '/system', icon: Activity },
  { label: 'Chat', href: '/chat', icon: MessageSquare },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] bg-cream border-r border-border z-40 flex flex-col">
      {/* Logo */}
      <div style={{
        padding: '16px 16px 15px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: 10
      }}>
        <img
          src="/goose-logo.png"
          alt="Goose OS"
          style={{
            width: 101,
            height: 'auto',
            display: 'block',
            flexShrink: 0
          }}
        />
        <div style={{
          paddingLeft: 4,
          display: 'flex',
          alignItems: 'baseline',
          gap: 5
        }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 17,
            letterSpacing: '-0.3px',
            color: 'var(--dark)'
          }}>
            GOOSE
          </span>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 17,
            letterSpacing: '-0.3px',
            color: 'var(--dark)'
          }}>
            OS
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto" style={{ paddingTop: 12 }}>
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-colors duration-100 relative',
                active
                  ? 'text-teal bg-teal/5 border-l-[3px] border-teal pl-[17px]'
                  : 'text-muted hover:text-dark border-l-[3px] border-transparent pl-[17px]'
              )}
            >
              <Icon size={15} strokeWidth={1.8} />
              <span className="font-sans">{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Status */}
      <div className="px-5 py-3 border-t border-border">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="label text-muted">All services up</span>
        </div>
      </div>
    </aside>
  )
}
