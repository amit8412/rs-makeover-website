import type { BookingStatus } from '@/lib/bookingSchema'
import { STATUS_INFO } from '@/lib/bookingSchema'
import { cn } from '@/lib/cn'

const tone: Record<BookingStatus, string> = {
  pending: 'border-rosegold-deep/40 bg-blush text-rosegold-deep',
  confirmed: 'border-emerald-800/30 bg-emerald-50 text-emerald-900',
  declined: 'border-red-800/30 bg-red-50 text-red-900',
  cancelled: 'border-brown/20 bg-brown/5 text-brown/70',
}

export default function StatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em]', tone[status], className)}>
      {STATUS_INFO[status].label}
    </span>
  )
}
