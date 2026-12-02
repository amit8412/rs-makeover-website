import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import Divider from '@/components/ui/Divider'
import SocialLinks from '@/components/ui/SocialLinks'
import { BOOK_CTA, NAV_LINKS, SITE, WHATSAPP_DISPLAY } from '@/config/site'

export default function Footer() {
  const { phone, email } = SITE.contact
  return (
    <footer className="grain relative isolate pb-[env(safe-area-inset-bottom)] text-cream">
      {/* Velvet fades in over the end of the previous section, so there is no hard edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -top-12 -z-10 bg-velvet lg:-top-20"
        style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 80px)', maskImage: 'linear-gradient(to bottom, transparent, #000 80px)' }}
      />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          {/* Typographic wordmark: the logo file has a light background and is only used on light surfaces */}
          <p className="font-display text-4xl font-semibold tracking-wide text-gold-grad">{SITE.name}</p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-cream/70">{SITE.tagline}</p>
          <p className="mt-1 text-sm italic text-cream/70">{SITE.artist.toLowerCase()}</p>
          <Button to={BOOK_CTA.to} variant="light" className="mt-8">{BOOK_CTA.label}</Button>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="w-fit text-cream/80 transition-colors hover:text-rosegold-light">{l.label}</Link>
          ))}
        </nav>
        <div className="space-y-4 text-sm text-cream/80">
          <p className="flex items-center gap-3"><MapPin size={16} className="shrink-0 text-rosegold-light" />{SITE.location}</p>
          <p className="text-xs text-cream/60">Hours: {SITE.hours}</p>
          <p className="text-xs text-cream/60">WhatsApp: {WHATSAPP_DISPLAY}</p>
          {phone && <p className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-rosegold-light" /><a href={`tel:${phone}`}>{phone}</a></p>}
          {email && <p className="flex items-center gap-3"><Mail size={16} className="shrink-0 text-rosegold-light" /><a href={`mailto:${email}`}>{email}</a></p>}
          <SocialLinks tone="dark" className="pt-2" />
        </div>
      </div>
      <Divider tone="dark" />
      <p className="py-6 text-center text-xs text-cream/60">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  )
}
