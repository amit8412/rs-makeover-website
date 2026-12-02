import { motion, useReducedMotion } from 'framer-motion'
import type { GalleryLayout, Photo } from '@/types'

const gridClasses: Record<GalleryLayout, string> = {
  bridal: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  engagement: 'grid-cols-2 sm:grid-cols-4',
  party: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
  editorial: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  hairstyling: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  mehndi: 'mx-auto max-w-4xl grid-cols-2',
}

const frameClasses: Record<GalleryLayout, string> = {
  bridal: 'rounded-t-[50%] rounded-b-md border border-rosegold/35 p-1',
  engagement: 'rounded-tl-[2.5rem] rounded-br-[2.5rem] border border-rosegold/30',
  party: 'rounded-[2rem] border border-rosegold/25',
  editorial: 'rounded-none border-y border-rosegold/50',
  hairstyling: 'rounded-t-[42%] rounded-b-2xl border border-rosegold/35 p-1',
  mehndi: 'rounded-[2rem] border border-rosegold/35 p-1',
}

const imageClasses: Record<GalleryLayout, string> = {
  bridal: 'rounded-t-[50%] rounded-b-sm object-[50%_20%]',
  engagement: 'object-[50%_24%]',
  party: 'rounded-[1.6rem] object-[50%_20%]',
  editorial: 'object-[50%_20%]',
  hairstyling: 'rounded-t-[42%] rounded-b-xl object-[50%_20%]',
  mehndi: 'rounded-[1.5rem] object-[50%_50%]',
}

/** Editorial frames vary by category; the lightbox always shows the full photo. */
export default function PhotoGrid({
  photos,
  onOpen,
  layout,
  indexOffset = 0,
  totalCount = photos.length + indexOffset,
}: {
  photos: Photo[]
  onOpen: (i: number) => void
  layout: GalleryLayout
  indexOffset?: number
  totalCount?: number
}) {
  const reduce = useReducedMotion()
  return (
    <ul className={`grid ${gridClasses[layout]} gap-3 sm:gap-5`}>
      {photos.map((p, i) => (
        <li key={p.id}>
          <motion.button
            type="button"
            onClick={() => onOpen(i + indexOffset)}
            aria-label={`View photo ${i + indexOffset + 1} of ${totalCount}`}
            className={`group relative block aspect-[4/5] w-full overflow-hidden bg-blush ${frameClasses[layout]}`}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={p.thumb}
              alt={p.alt}
              width={p.width}
              height={p.height}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-105 ${imageClasses[layout]}`}
            />
          </motion.button>
        </li>
      ))}
    </ul>
  )
}
