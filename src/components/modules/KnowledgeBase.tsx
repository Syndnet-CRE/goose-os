'use client'
import { useState, useEffect } from 'react'
import { mockKnowledgeFiles, mockDailyIntake } from '@/lib/mock-data'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Search, RefreshCw, Upload, FolderOpen } from 'lucide-react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001'

interface KnowledgeStats {
  total_files: number
  total_chunks: number
  last_sync: string
  vault_path: string
}

interface VaultFolder {
  folder: string
  file_count: number
  files: { name: string; size: number; modified: string }[]
}

export function KnowledgeBase() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [stats, setStats] = useState<KnowledgeStats | null>(null)
  const [folders, setFolders] = useState<VaultFolder[]>([])
  const [loadingStats, setLoadingStats] = useState(true)
  const [loadingFolders, setLoadingFolders] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/api/knowledge/stats`)
      .then(r => r.json())
      .then(setStats)
      .catch(() => null)
      .finally(() => setLoadingStats(false))

    fetch(`${API_BASE}/api/knowledge`)
      .then(r => r.json())
      .then(setFolders)
      .catch(() => setFolders([]))
      .finally(() => setLoadingFolders(false))
  }, [])

  const selectedFiles = selectedFolder
    ? folders.find(f => f.folder === selectedFolder)?.files ?? []
    : folders.flatMap(f => f.files)

  const filteredFiles = selectedFiles.filter(f =>
    !search || f.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalFiles = stats?.total_files ?? 0
  const totalChunks = stats?.total_chunks ?? 0
  const lastSync = stats?.last_sync
    ? new Date(stats.last_sync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '—'

  return (
    <div className="space-y-4">
      {/* ChromaDB stats */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div>
              <div className="label text-muted">Total Chunks</div>
              <div className="font-playfair font-bold text-2xl text-dark">
                {loadingStats ? '…' : totalChunks > 0 ? totalChunks.toLocaleString() : '—'}
              </div>
            </div>
            <div>
              <div className="label text-muted">Indexed Files</div>
              <div className="font-playfair font-bold text-2xl text-teal">
                {loadingStats ? '…' : totalFiles.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="label text-muted">Vault Folders</div>
              <div className="font-playfair font-bold text-2xl text-orange">
                {loadingFolders ? '…' : folders.length}
              </div>
            </div>
            <div>
              <div className="label text-muted">Last Sync</div>
              <div className="mono text-dark text-sm">{loadingStats ? '…' : lastSync}</div>
            </div>
          </div>
          <Button variant="teal" size="sm">
            <RefreshCw size={12} /> Sync Now
          </Button>
        </div>
      </Card>

      {/* Daily intake + drag zone */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionLabel>Daily Intake</SectionLabel>
          <div className="flex items-end gap-3">
            <div>
              <div className="label text-muted">Today</div>
              <div className="font-playfair font-bold text-3xl text-dark">{mockDailyIntake.today}</div>
            </div>
            <div>
              <div className="label text-muted">7d Avg</div>
              <div className="font-playfair font-bold text-3xl text-muted">{mockDailyIntake.avg}</div>
            </div>
          </div>
          <div className="flex items-end gap-1 mt-3 h-12">
            {mockDailyIntake.week.map((v, i) => (
              <div key={i} className="flex-1 bg-teal rounded-sm opacity-70 hover:opacity-100 transition-opacity"
                style={{ height: `${(v / 8) * 100}%` }} />
            ))}
          </div>
        </Card>

        <div className="border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-2 text-muted hover:border-teal hover:text-teal transition-colors cursor-pointer p-6">
          <Upload size={20} />
          <span className="label">Drop files to ingest</span>
          <span className="body text-xs text-center">Markdown, PDF, TXT — auto-indexed to ChromaDB</span>
        </div>
      </div>

      {/* Main panel */}
      <div className="flex gap-4 h-[500px]">
        {/* Folder tree */}
        <div className="w-[240px] shrink-0">
          <Card className="h-full overflow-y-auto">
            <SectionLabel>Vault Folders</SectionLabel>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedFolder(null)}
                className={`w-full text-left flex items-center justify-between px-2 py-1.5 rounded text-sm transition-colors ${!selectedFolder ? 'bg-teal/10 text-teal' : 'text-muted hover:text-dark'}`}
              >
                <span className="flex items-center gap-2"><FolderOpen size={13} /> All Files</span>
                <span className="label">{totalFiles}</span>
              </button>
              {folders.map(folder => (
                <button
                  key={folder.folder}
                  onClick={() => setSelectedFolder(folder.folder)}
                  className={`w-full text-left flex items-center justify-between px-2 py-1.5 rounded text-sm transition-colors ${selectedFolder === folder.folder ? 'bg-teal/10 text-teal' : 'text-muted hover:text-dark'}`}
                >
                  <span className="flex items-center gap-2 truncate"><FolderOpen size={13} /> {folder.folder}</span>
                  <span className="label shrink-0 ml-1">{folder.file_count}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* File list */}
        <div className="flex-1">
          <Card className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-cream border border-border rounded px-3 py-1.5 flex-1">
                <Search size={13} className="text-muted" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search files..."
                  className="bg-transparent body text-sm outline-none flex-1 text-dark placeholder:text-muted"
                />
              </div>
              <span className="label text-muted">{filteredFiles.length} files</span>
            </div>

            <div className="overflow-y-auto flex-1 -mx-4 px-4">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {['File', 'Size', 'Modified'].map(h => (
                      <th key={h} className="label text-muted text-left pb-2 pr-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredFiles.map((f, i) => (
                    <tr key={i} className="hover:bg-cream/50 transition-colors">
                      <td className="py-2 pr-3 font-sans text-dark max-w-[300px] truncate">{f.name}</td>
                      <td className="py-2 pr-3 mono text-muted">{(f.size / 1024).toFixed(1)}KB</td>
                      <td className="py-2 pr-3 mono text-muted">{new Date(f.modified).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {filteredFiles.length === 0 && (
                    <tr><td colSpan={3} className="py-8 text-center text-muted body text-sm">
                      {loadingFolders ? 'Loading vault…' : 'No files found'}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
