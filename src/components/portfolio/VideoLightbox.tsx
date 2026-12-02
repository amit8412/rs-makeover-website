import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Reel } from '@/types'

interface Props {
  reels: Reel[]
  index: number
  onClose: () => void
  onIndex: (index: number) => void
}

export default function VideoLightbox({ reels, index, onClose, onIndex }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [failedId, setFailedId] = useState<string | null>(null)
  const reel = reels[index]
  const previous = useCallback(() => onIndex((index - 1 + reels.length) % reels.length), [index, onIndex, reels.length])
  const next = useCallback(() => onIndex((index + 1) % reels.length), [index, onIndex, reels.length])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'ArrowLeft' && !(event.target instanceof HTMLVideoElement) && reels.length > 1) {
        event.preventDefault()
        previous()
      } else if (event.key === 'ArrowRight' && !(event.target instanceof HTMLVideoElement) && reels.length > 1) {
        event.preventDefault()
        next()
      } else if (event.key === 'Tab') {
        const focusable = root.current?.querySelectorAll<HTMLElement>('button:not(:disabled), video[controls], [tabindex]:not([tabindex="-1"])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [next, onClose, previous, reels.length])

  if (!reel) return null

  const buttonClass = 'absolute z-10 rounded-full bg-cream/90 p-3 text-brown shadow-soft transition hover:bg-white focus-visible:outline-cream'

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Video viewer"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-brown/95 p-4 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]"
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <button ref={closeButton} type="button" onClick={onClose} aria-label="Close video" className={`${buttonClass} right-4 top-[max(1rem,env(safe-area-inset-top))]`}>
        <X size={22} />
      </button>
      {reels.length > 1 && (
        <>
          <button type="button" onClick={previous} aria-label="Previous video" className={`${buttonClass} left-3 top-1/2 -translate-y-1/2`}>
            <ChevronLeft size={24} />
          </button>
          <button type="button" onClick={next} aria-label="Next video" className={`${buttonClass} right-3 top-1/2 -translate-y-1/2`}>
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <div className="relative flex max-h-[88svh] max-w-[90vw] items-center justify-center">
        <video
          key={reel.id}
          src={reel.src}
          poster={reel.poster}
          autoPlay
          controls
          playsInline
          preload="auto"
          aria-label={`Reel ${index + 1} of ${reels.length}`}
          className="max-h-[88svh] max-w-[90vw] rounded-lg bg-black object-contain"
          onError={() => setFailedId(reel.id)}
          onLoadedData={() => setFailedId(null)}
        />
        {failedId === reel.id && (
          <p role="alert" className="absolute bottom-4 rounded bg-brown/90 px-4 py-2 text-sm text-cream">
            This video could not be loaded. Please try again later.
          </p>
        )}
      </div>
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-cream/75">
        {index + 1} / {reels.length}
      </p>
    </div>
  )
}
