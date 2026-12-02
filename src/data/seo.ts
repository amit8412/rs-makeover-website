import { SITE } from '../config/site'
import { CATEGORIES } from './portfolio'
import { SERVICE_PAGES } from './services'

export interface PageSeo {
  path: string
  title: string
  description: string
  noindex?: boolean
}

const brandTitle = (title: string) => `${title} | ${SITE.name}`

const staticPages: PageSeo[] = [
  { path: '/', title: `${SITE.name} | Makeup Artistry by Rohit Shivvanshi`, description: 'Bridal, engagement, party and soft-glam makeup artistry by Rohit Shivvanshi in Nagpur, Maharashtra. Explore the portfolio and enquire on WhatsApp.' },
  { path: '/about', title: brandTitle('About'), description: 'Meet Rohit Shivvanshi of RS MAKEOVER, a makeup artist based in Nagpur, Maharashtra. Learn about the artistry and get in touch.' },
  { path: '/services', title: brandTitle('Makeup and beauty services'), description: 'Explore bridal, engagement, party, soft-glam, model, hairstyling and mehndi services from RS MAKEOVER in Nagpur.' },
  { path: '/portfolio', title: brandTitle('Portfolio'), description: 'Browse the current RS MAKEOVER portfolio categories and original photos.' },
  { path: '/reels', title: brandTitle('Reels and videos'), description: 'Watch makeup artistry and occasion looks by RS MAKEOVER in Nagpur, Maharashtra.' },
  { path: '/booking', title: brandTitle('Book an appointment'), description: 'Send an appointment enquiry to RS MAKEOVER in Nagpur. A booking is confirmed only after direct approval.' },
  { path: '/contact', title: brandTitle('Contact'), description: 'Contact RS MAKEOVER in Nagpur, Maharashtra by WhatsApp, phone, email or Instagram.' },
]

export const SEO_ROUTES: PageSeo[] = [
  ...staticPages,
  ...CATEGORIES.filter((category) => category.photos.length > 0).map((category) => ({
    path: `/portfolio/${category.slug}`,
    title: brandTitle(category.title),
    description: `${category.intro} View original RS MAKEOVER portfolio photos from Nagpur.`,
  })),
  ...SERVICE_PAGES.map((service) => ({
    path: `/services/${service.slug}`,
    title: brandTitle(service.title),
    description: `${service.detail} Enquire with RS MAKEOVER in Nagpur, Maharashtra.`,
  })),
]

export function getPageSeo(pathname: string, fallbackTitle?: string): PageSeo {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = SEO_ROUTES.find((item) => item.path === path)
  if (page) return page

  const category = path.startsWith('/portfolio/')
    ? CATEGORIES.find((item) => `/portfolio/${item.slug}` === path)
    : undefined
  if (category) return {
    path,
    title: brandTitle(category.title),
    description: `${category.intro} More original portfolio photos are needed to complete this gallery.`,
    noindex: category.photos.length === 0,
  }

  if (path === '/booking/status') return { path, title: brandTitle('Booking status'), description: 'Check the status of an RS MAKEOVER appointment enquiry.', noindex: true }
  if (path === '/admin/bookings') return { path, title: brandTitle('Bookings admin'), description: 'RS MAKEOVER booking administration.', noindex: true }
  if (path === '/design-system') return { path, title: brandTitle('Design system'), description: 'RS MAKEOVER design system preview.', noindex: true }

  const service = path.startsWith('/services/')
    ? SERVICE_PAGES.find((item) => `/services/${item.slug}` === path)
    : undefined
  if (service) return { path, title: brandTitle(service.title), description: `${service.detail} Enquire with RS MAKEOVER in Nagpur, Maharashtra.` }

  return {
    path,
    title: brandTitle(fallbackTitle ?? 'Page not found'),
    description: 'RS MAKEOVER makeup artistry in Nagpur, Maharashtra.',
    noindex: true,
  }
}