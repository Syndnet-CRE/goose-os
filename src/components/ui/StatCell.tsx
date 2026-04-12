interface StatCellProps {
  label: string
  value: string | number
  sub?: string
  accent?: 'teal' | 'orange' | 'urgent' | 'blue' | 'purple'
}

const accentMap = {
  teal: 'text-teal',
  orange: 'text-orange',
  urgent: 'text-urgent',
  blue: 'text-blue',
  purple: 'text-purple',
}

export function StatCell({ label, value, sub, accent }: StatCellProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="label text-muted">{label}</span>
      <span className={`font-playfair font-700 text-3xl leading-none ${accent ? accentMap[accent] : 'text-dark'}`}>
        {value}
      </span>
      {sub && <span className="body text-xs">{sub}</span>}
    </div>
  )
}
