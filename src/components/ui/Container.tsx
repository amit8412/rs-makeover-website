import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export default function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('container-x', className)}>{children}</div>
}
