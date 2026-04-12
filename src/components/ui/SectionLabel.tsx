interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`label text-muted pb-2 mb-3 border-b border-border ${className}`}>
      {children}
    </div>
  )
}
