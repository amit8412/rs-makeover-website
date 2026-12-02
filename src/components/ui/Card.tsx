import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'plain' | 'framed' | 'dark'

const variants: Record<Variant, string> = {
  plain: 'border border-rosegold/25 bg-white/70',
  // double hairline, the same language as the logo ring
  framed: 'border border-rosegold/40 bg-cream outline outline-1 outline-offset-[6px] outline-rosegold/25',
  dark: 'border border-rosegold-light/30 bg-brown text-cream',
}

interface Props { children: ReactNode; variant?: Variant; interactive?: boolean; className?: string }

export default function Card({ children, variant = 'plain', interactive, className }: Props) {
  return (
    <div
      className={cn(
        'rounded-[1.25rem] p-7 sm:p-9',
        variants[variant],
        interactive && 'transition duration-500 ease-luxe hover:-translate-y-1 hover:shadow-soft',
        className,
      )}
    >
      {children}
    </div>
  )
}
