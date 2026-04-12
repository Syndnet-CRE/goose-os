import { clsx } from 'clsx'

type BadgeVariant = 'urgent' | 'priority' | 'surface' | 'teal' | 'blue' | 'purple' | 'orange' | 'muted' | 'green' | 'red'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  urgent: 'bg-red-100 text-urgent border border-red-200',
  priority: 'bg-orange-50 text-orange border border-orange-200',
  surface: 'bg-teal-50 text-teal border border-teal-200',
  teal: 'bg-teal text-white',
  blue: 'bg-blue-50 text-blue border border-blue-200',
  purple: 'bg-purple-50 text-purple border border-purple-200',
  orange: 'bg-orange-50 text-orange border border-orange-200',
  muted: 'bg-border text-muted',
  green: 'bg-green-50 text-green-700 border border-green-200',
  red: 'bg-red-50 text-urgent border border-red-200',
}

export function Badge({ variant = 'muted', children, className }: BadgeProps) {
  return (
    <span className={clsx('label inline-block px-2 py-0.5 rounded text-[9px]', variantClasses[variant], className)}>
      {children}
    </span>
  )
}
