'use client'
import { clsx } from 'clsx'

type Variant = 'teal' | 'orange' | 'urgent' | 'ghost' | 'outline' | 'muted'
type Size = 'xs' | 'sm' | 'md'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variantClasses: Record<Variant, string> = {
  teal: 'bg-teal text-white hover:bg-opacity-90',
  orange: 'border border-orange text-orange hover:bg-orange hover:text-white',
  urgent: 'bg-urgent text-white hover:bg-opacity-90',
  ghost: 'text-muted hover:text-dark hover:bg-border',
  outline: 'border border-border text-muted hover:border-dark hover:text-dark',
  muted: 'border border-border text-muted hover:bg-border',
}

const sizeClasses: Record<Size, string> = {
  xs: 'px-2 py-0.5 text-xs',
  sm: 'px-3 py-1 text-xs',
  md: 'px-4 py-1.5 text-sm',
}

export function Button({ variant = 'outline', size = 'sm', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center gap-1.5 rounded font-sans font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
