import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <TopBar />
      <main className="ml-[240px] pt-[56px] min-h-screen bg-cream">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
