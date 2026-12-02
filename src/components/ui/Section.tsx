import type { ReactNode } from 'react'
import Container from '@/components/ui/Container'
import { cn } from '@/lib/cn'

export type SectionTone = 'cream' | 'blush' | 'white' | 'brown'

const tones: Record<SectionTone, string> = {
  cream: 'bg-cream',
  blush: 'bg-blush bg-blush-wash',
  white: 'bg-white',
  brown: 'bg-velvet text-cream',
}
const spacing = { md: 'py-16 sm:py-20', lg: 'py-20 sm:py-28 lg:py-32' }

interface Props { children: ReactNode; tone?: SectionTone; size?: 'md' | 'lg'; id?: string; grain?: boolean; className?: string }

/** Standard page band: sets background, vertical rhythm and container width. */
export default function Section({ children, tone = 'cream', size = 'lg', id, grain, className }: Props) {
  return (
    <section id={id} className={cn(tones[tone], spacing[size], grain && 'grain', className)}>
      <Container>{children}</Container>
    </section>
  )
}
