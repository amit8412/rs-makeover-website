import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'
import type { Reel } from '@/types'
import { cn } from '@/lib/cn'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

interface Props {
  reel: Reel
  index: number
  activeId?: string | null
  onActivate?: (id: string) => void
  onOpen?: (reel: Reel) => void
  label?: string
}

/** Poster-first video card; optionally opens the video in a lightbox. */
export default function VideoCard({ reel, index, activeId, onActivate, onOpen, label = `Reel ${index + 1}` }: Props) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (activeId !== reel.id && started) setStarted(false)
  }, [activeId, reel.id, started])

  const activate = () => {
    if (!onActivate) return
    onActivate(reel.id)
    setStarted(true)
  }
  const landscape = reel.width > reel.height
  const cardClass = cn('group relative overflow-hidden rounded-[1.25rem] bg-brown shadow-soft', landscape ? 'col-span-2 aspect-video' : 'aspect-[9/16]')
  const preview = (
    <>
      <img src={reel.poster} alt={`${label} thumbnail`} width={reel.width} height={reel.height} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      <span aria-hidden="true" className="absolute inset-0 bg-brown/10 transition-colors group-hover:bg-brown/25" />
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-brown shadow-soft transition duration-500 ease-luxe group-hover:scale-105">
        <Play size={26} className="ml-1" />
      </span>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-brown/60 px-2.5 py-1 text-[11px] tracking-wide text-cream backdrop-blur">{fmt(reel.duration)}</span>
    </>
  )

  if (onOpen) {
    return (
      <button type="button" onClick={() => onOpen(reel)} aria-label={`Play ${label.toLowerCase()}`} className={cardClass}>
        {preview}
      </button>
    )
  }

  return (
    <div className={cardClass}>
      {started ? (
        <video
          src={reel.src}
          poster={reel.poster}
          playsInline
          autoPlay
          controls
          preload="metadata"
          aria-label={label}
          data-reel={reel.id}
          className="h-full w-full bg-brown object-contain"
          onPlay={() => onActivate?.(reel.id)}
        />
      ) : (
        <button type="button" onClick={activate} aria-label={`Play ${label.toLowerCase()}`} className="absolute inset-0">
          {preview}
        </button>
      )}
    </div>
  )
}
