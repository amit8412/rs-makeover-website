import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize, X } from 'lucide-react'
import type { Photo } from '@/types'

interface Props { photos: Photo[]; index: number; onClose: () => void; onIndex: (i: number) => void }

/** Full-screen viewer: arrows, swipe, keyboard, optional browser fullscreen. Locks page scroll. */
export default function Lightbox({ photos, index, onClose, onIndex }: Props) {
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const n = photos.length
  const photo = photos[index]
  const [canFs] = useState(() => typeof document !== 'undefined' && document.fullscreenEnabled)

  const prev = useCallback(() => onIndex((index - 1 + n) % n), [index, n, onIndex])
  const next = useCallback(() => onIndex((index + 1) % n), [index, n, onIndex])
  const close = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    onClose()
  }, [onClose])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => { document.body.style.overflow = prevOverflow }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, next, prev])

  useEffect(() => {
    // warm the neighbouring photos so arrows feel instant
    ;[photos[(index + 1) % n], photos[(index - 1 + n) % n]].forEach((p) => { new Image().src = p.src })
  }, [index, n, photos])

  const toggleFs = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void root.current?.requestFullscreen()
  }

  const btn = 'absolute z-10 rounded-full bg-cream/10 p-3 text-cream backdrop-blur transition hover:bg-cream/25'

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-brown/95 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]"
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <button ref={closeBtn} onClick={close} aria-label="Close viewer" className={`${btn} right-4 top-[max(1rem,env(safe-area-inset-top))]`}><X size={22} /></button>
      {canFs && <button onClick={toggleFs} aria-label="Toggle full screen" className={`${btn} right-16 top-[max(1rem,env(safe-area-inset-top))] hidden sm:block`}><Maximize size={20} /></button>}
      {n > 1 && <button onClick={prev} aria-label="Previous photo" className={`${btn} left-3 top-1/2 -translate-y-1/2`}><ChevronLeft size={24} /></button>}
      {n > 1 && <button onClick={next} aria-label="Next photo" className={`${btn} right-3 top-1/2 -translate-y-1/2`}><ChevronRight size={24} /></button>}
      <motion.img
        key={photo.id}
        src={photo.src}
        alt={photo.alt}
        draggable={false}
        drag={n > 1 ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.35}
        onDragEnd={(_, info) => { if (info.offset.x < -80) next(); else if (info.offset.x > 80) prev() }}
        initial={reduce ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-h-[86svh] max-w-[94vw] select-none rounded-lg object-contain"
      />
      <p className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-cream/80">{index + 1} / {n}</p>
    </div>
  )
}
