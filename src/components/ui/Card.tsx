import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-white border border-border rounded-lg p-4',
        onClick && 'cursor-pointer hover:border-teal-soft transition-colors duration-150',
        className
      )}
    >
      {children}
    </div>
  )
}
