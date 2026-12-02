import Star from '@/components/ui/Star'
import { cn } from '@/lib/cn'

export default function Divider({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const line = tone === 'dark' ? 'from-transparent to-rosegold-light/70' : 'from-transparent to-rosegold/60'
  return (
    <div role="separator" className={cn('flex items-center justify-center gap-4', className)}>
      <span className={cn('h-px w-16 bg-gradient-to-r sm:w-24', line)} />
      <Star className="h-3 w-3 text-rosegold" />
      <span className={cn('h-px w-16 bg-gradient-to-l sm:w-24', line)} />
    </div>
  )
}
