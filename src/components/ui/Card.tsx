import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  highlighted?: boolean
}

export default function Card({
  children,
  className = '',
  highlighted = false,
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8 ${
        highlighted
          ? 'border-sage-300 ring-2 ring-sage-300/50'
          : 'border-cream-200'
      } ${className}`}
    >
      {children}
    </div>
  )
}
