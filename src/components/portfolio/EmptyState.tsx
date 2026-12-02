import Button from '@/components/ui/Button'
import Star from '@/components/ui/Star'
import { BOOK_CTA, INSTAGRAM_URL } from '@/config/site'

/** Shown for categories that have no uploaded work yet. Never shows placeholder or stock photos. */
export default function EmptyState({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-xl rounded-[1.25rem] border border-rosegold/40 bg-cream px-6 py-16 text-center outline outline-1 outline-offset-[6px] outline-rosegold/25 sm:px-12">
      <Star className="mx-auto h-5 w-5 text-rosegold" />
      <h2 className="mt-5 text-h3">{title}</h2>
      <p className="mx-auto mt-3 max-w-sm text-brown/75">More original portfolio photos are needed to complete this gallery. No substitute imagery is shown.</p>
      <p className="mx-auto mt-3 max-w-sm text-sm text-brown/65">Follow on Instagram or get in touch about this service.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href={INSTAGRAM_URL} variant="outline">Instagram</Button>
        <Button to={BOOK_CTA.to}>{BOOK_CTA.label}</Button>
      </div>
    </div>
  )
}
