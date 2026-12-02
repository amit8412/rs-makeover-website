/**
 * Single source of truth for brand details.
 * Leave a contact value empty ('') to hide it everywhere. Never add fake details.
 */
export const SITE = {
  name: 'RS MAKEOVER',
  tagline: 'Creating timeless beauty, effortlessly.',
  artist: 'BY ROHIT SHIVVANSHI',
  location: 'Plot No. 419, Angulimal Nagar, Nagpur, Maharashtra, India',
  hours: 'Daily, 9:00 AM – 10:00 PM',
  services: ['Bridal Makeup Artist', 'Model Makeup Artist', 'Makeup Artistry', 'Mehndi Artist'],
  contact: {
    whatsapp: '918830869747', // official booking number +91 88308 69747
    phone: '+918830869747',
    email: 'rohitshivvanshi1@gmail.com',
    instagram: 'r.s_make.over.r', // final handle
  },
  assets: {
    logo: '/brand/logo.png', // original logo, never edit this file
    poster: '/brand/poster.png',
  },
} as const

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Reels', to: '/reels' },
  { label: 'Contact', to: '/contact' },
] as const

export const BOOK_CTA = { label: 'Book appointment', to: '/booking' } as const

/** Short service line shown in the hero. */
export const HERO_SERVICES = ['Bridal', 'Model', 'Makeup artistry', 'Mehndi'] as const

/** WhatsApp chat link with a prefilled message. Returns '' until a number is set in SITE.contact. */
export function whatsappLink(message = 'Hi Rohit, I would like to book a makeup appointment.'): string {
  const n = SITE.contact.whatsapp
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : ''
}

/** Final Instagram profile. Every Instagram link on the site uses this and opens in a new tab. */
export const INSTAGRAM_URL = `https://www.instagram.com/${SITE.contact.instagram}`

/** 'full' shows the whole poster with crisp edges. 'blend' softly dissolves the poster edges into the page. */
export const HERO_POSTER_MODE: 'full' | 'blend' = 'full'

export const WHATSAPP_DISPLAY = '+91 88308 69747'
