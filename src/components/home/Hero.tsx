import { Instagram, MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Button from '@/components/ui/Button'
import { BOOK_CTA, HERO_SERVICES, INSTAGRAM_URL, SITE, whatsappLink } from '@/config/site'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } }
  const wa = whatsappLink()
  const { instagram } = SITE.contact

  return (
    <section id="home-hero" className="grain relative isolate flex min-h-[80svh] overflow-hidden bg-blush bg-blush-wash lg:min-h-[85svh]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={SITE.assets.poster}
          width={1254}
          height={1254}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-30 blur-[28px] sm:blur-[42px]"
        />
        <div className="absolute inset-0 bg-cream/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/85 via-blush/55 to-cream/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.28),transparent_72%)]" />
      </div>

      <div className="container-x relative z-10 grid w-full flex-1 items-center gap-4 py-6 md:grid-cols-[0.92fr_1.08fr] md:gap-4 md:py-8 lg:min-h-[85svh] lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-10">
        <div className="relative z-10 order-1 mx-auto w-full max-w-2xl text-center md:order-1 md:text-left">
          <motion.p className="mb-2 text-xs uppercase tracking-[0.3em] text-rosegold-deep sm:text-sm md:mb-3" {...rise(0.12)}>
            RS MAKEOVER · Makeup Artistry
          </motion.p>
          <motion.h1 className="text-display mx-auto max-w-2xl md:mx-0" {...rise(0.18)}>
            Where beauty meets <em className="pr-1 italic text-gold-grad">artistry.</em>
          </motion.h1>
          <motion.p className="mt-2 font-display text-xl italic text-rosegold-deep sm:text-2xl md:mt-3" {...rise(0.24)}>
            Creating timeless beauty, effortlessly.
          </motion.p>

          <motion.ul
            aria-label="Services"
            className="mt-4 flex flex-wrap justify-center divide-x divide-rosegold/50 text-[10px] uppercase tracking-[0.14em] text-brown/80 sm:text-[11px] sm:tracking-[0.26em] md:mt-5 md:justify-start"
            {...rise(0.32)}
          >
            {HERO_SERVICES.map((service) => (
              <li key={service} className="px-2.5 sm:px-4">{service}</li>
            ))}
          </motion.ul>

          <motion.p className="mx-auto mt-3 max-w-xl text-lead text-brown/75 md:mx-0 md:mt-4" {...rise(0.4)}>
            Bridal, model and occasion makeup, and mehndi, by Rohit Shivvanshi in Nagpur, Maharashtra.
          </motion.p>

          <motion.div className="mt-5 flex flex-wrap justify-center gap-4 md:mt-7 md:justify-start" {...rise(0.5)}>
            <Button to={BOOK_CTA.to}>{BOOK_CTA.label}</Button>
            <Button to="/portfolio" variant="outline">Explore portfolio</Button>
          </motion.div>

          {(wa || instagram) && (
            <motion.div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm md:mt-6 md:justify-start" {...rise(0.6)}>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-rosegold-deep">
                  <MessageCircle size={18} className="text-rosegold-deep" />Chat on WhatsApp
                </a>
              )}
              {instagram && (
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-rosegold-deep">
                  <Instagram size={18} className="text-rosegold-deep" />@{instagram}
                </a>
              )}
            </motion.div>
          )}
        </div>

        <motion.div
          className="relative order-2 flex w-full justify-center md:order-2"
          initial={reduce ? false : { opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.35, ease }}
        >
          <img
            src={SITE.assets.poster}
            width={1254}
            height={1254}
            alt="Original RS MAKEOVER makeup artistry poster"
            loading="eager"
            decoding="async"
            className="block h-auto max-h-[48svh] w-[min(72vw,28rem)] object-contain md:max-h-[74svh] md:w-[min(48vw,40rem)]"
          />
        </motion.div>
      </div>
    </section>
  )
}
