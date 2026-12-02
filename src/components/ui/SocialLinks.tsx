import { Instagram, MessageCircle } from 'lucide-react'
import { INSTAGRAM_URL, SITE, whatsappLink } from '@/config/site'
import { cn } from '@/lib/cn'

/** Renders only the channels that are filled in src/config/site.ts. */
export default function SocialLinks({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const { instagram, whatsapp } = SITE.contact
  const item = cn(
    'flex h-10 w-10 items-center justify-center rounded-full border transition duration-300 ease-luxe hover:-translate-y-0.5',
    tone === 'dark'
      ? 'border-cream/40 text-cream hover:bg-cream hover:text-brown'
      : 'border-rosegold-deep/60 text-brown hover:bg-brown hover:text-cream',
  )
  if (!instagram && !whatsapp) return null
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {instagram && (
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={item}>
          <Instagram size={18} />
        </a>
      )}
      {whatsapp && (
        <a
  href={whatsappLink()}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
  className={item}
>
          <MessageCircle size={18} />
        </a>
      )}
    </div>
  )
}
