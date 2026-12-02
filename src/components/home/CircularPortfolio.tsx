import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import { SITE } from '@/config/site'
import { CATEGORIES } from '@/data/portfolio'

const looks = CATEGORIES
  .filter((category) => category.photos.length > 0)
  .map((category) => ({
    title: category.title,
    service: category.title,
    description: category.intro,
    image: category.photos[0].src,
    category: category.slug,
  }))

const wrap = (index: number) => (index + looks.length) % looks.length

export default function CircularPortfolio() {
  const [active, setActive] = useState(0)
  const [width, setWidth] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const dragStart = useRef<number | null>(null)
  const dragged = useRef(false)
  const reduce = useReducedMotion()
  const selected = looks[active]

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const move = (step: number) => setActive((current) => wrap(current + step))
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX
    dragged.current = false
    if (event.target instanceof HTMLElement) event.target.setPointerCapture(event.pointerId)
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return
    const distance = event.clientX - dragStart.current
    if (Math.abs(distance) > 32) {
      dragged.current = true
      move(distance < 0 ? 1 : -1)
    }
    dragStart.current = null
  }

  return (
    <Section id="home-portfolio" tone="cream" size="lg">
      <SectionHeading
        eyebrow="The signature portfolio"
        title="A look for every moment."
        subtitle="Explore the artistry. Drag, swipe or use the arrows to turn the circle."
        flourish
      />

      <div className="mx-auto mt-8 max-w-6xl sm:mt-12">
        <div
          ref={stage}
          className="relative h-[22rem] overflow-hidden rounded-[50%] border-y border-rosegold/30 bg-[radial-gradient(ellipse_at_center,#fffaf7_0%,#fbe8e0_62%,#eed0c2_100%)] [perspective:1000px] sm:h-[29rem] lg:h-[34rem]"
          role="region"
          aria-roledescription="carousel"
          aria-label="RS MAKEOVER signature portfolio"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              move(-1)
            } else if (event.key === 'ArrowRight') {
              event.preventDefault()
              move(1)
            }
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { dragStart.current = null }}
          style={{ touchAction: 'pan-y' }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] rounded-[50%] border border-rosegold/25 shadow-[inset_0_0_0_7px_rgba(255,255,255,0.2)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[17%] rounded-[50%] border border-rosegold/15" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-rosegold/40 bg-white/70 p-3 shadow-[0_12px_35px_rgba(59,26,18,0.12)] backdrop-blur-sm sm:h-32 sm:w-32 sm:p-4">
            <img src="/brand/logo.webp" alt="" className="h-full w-full object-contain" />
          </div>

          {looks.map((look, index) => {
            const relative = wrap(index - active)
            const angle = (relative * Math.PI * 2) / looks.length
            const depth = Math.cos(angle)
            const x = Math.sin(angle) * Math.min(width * 0.29, 430)
            const y = -depth * (width < 640 ? 74 : 112)
            const scale = 0.68 + ((depth + 1) / 2) * 0.32
            const isActive = index === active

            return (
              <motion.button
                key={look.title}
                type="button"
                aria-label={`Show ${look.title} look`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  if (dragged.current) {
                    dragged.current = false
                    return
                  }
                  setActive(index)
                }}
                className="absolute left-1/2 top-1/2 w-[6.75rem] overflow-hidden rounded-[5rem_5rem_0.8rem_0.8rem] border border-rosegold/50 bg-cream p-1.5 shadow-[0_16px_36px_rgba(59,26,18,0.24)] outline-none focus-visible:ring-2 focus-visible:ring-rosegold-deep sm:w-36 sm:p-2 lg:w-40"
                style={{ zIndex: Math.round((depth + 1) * 10), translate: '-50% -50%' }}
                initial={false}
                animate={{ x, y, z: depth * 150, scale, opacity: 0.56 + ((depth + 1) / 2) * 0.44 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 100, damping: 20, mass: 0.8 }}
              >
                <img
                  src={look.image}
                  alt=""
                  draggable={false}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="aspect-[3/4] w-full rounded-[5rem_5rem_0.35rem_0.35rem] object-cover"
                />
                <span className="sr-only">{look.title}</span>
              </motion.button>
            )
          })}
        </div>

        <div className="mx-auto mt-6 flex max-w-3xl items-center justify-between gap-4">
          <button type="button" onClick={() => move(-1)} aria-label="Previous portfolio look" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rosegold/50 text-brown transition-colors hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rosegold-deep">
            <ArrowLeft size={18} />
          </button>

          <div className="min-h-32 flex-1 text-center sm:min-h-36">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.title}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.25 }}
              >
                <p className="text-[10px] uppercase tracking-[0.24em] text-rosegold-deep sm:text-xs">{selected.service}</p>
                <h3 className="mt-1 font-display text-3xl text-brown sm:text-4xl">{selected.title}</h3>
                <p className="mx-auto mt-1 max-w-lg text-sm leading-6 text-brown/70">{selected.description}</p>
                <Link to={`/portfolio/${selected.category}`} className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-rosegold-deep underline decoration-rosegold/50 underline-offset-4 hover:text-brown">
                  Explore this look <span aria-hidden="true">↗</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <button type="button" onClick={() => move(1)} aria-label="Next portfolio look" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rosegold/50 text-brown transition-colors hover:bg-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rosegold-deep">
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.18em] text-brown/55 sm:text-xs">
          <MoveHorizontal size={14} aria-hidden="true" />
          Drag or swipe to explore · use ← and → when focused
        </p>
        <p className="sr-only" aria-live="polite">
          Look {active + 1} of {looks.length}: {selected.title}. {SITE.tagline}
        </p>
      </div>
    </Section>
  )
}
