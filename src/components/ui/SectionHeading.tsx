import Divider from '@/components/ui/Divider'
import { cn } from '@/lib/cn'

interface Props {
  title: string
  subtitle?: string
  eyebrow?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  flourish?: boolean
  as?: 'h1' | 'h2'
  className?: string
}

export default function SectionHeading({ title, subtitle, eyebrow, align = 'left', tone = 'light', flourish, as: Tag = 'h2', className }: Props) {
  const center = align === 'center'
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cn('mb-3 text-sm italic tracking-wide', tone === 'dark' ? 'text-rosegold-light' : 'text-rosegold-deep')}>{eyebrow}</p>}
      <Tag className={cn('text-h2', tone === 'dark' && 'text-cream')}>{title}</Tag>
      {flourish && <Divider tone={tone} className={cn('mt-5', !center && '!justify-start')} />}
      {subtitle && <p className={cn('mt-5 text-lead', tone === 'dark' ? 'text-cream/80' : 'text-brown/75')}>{subtitle}</p>}
    </div>
  )
}
