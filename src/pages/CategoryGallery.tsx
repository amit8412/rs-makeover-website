import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import CategoryTabs from '@/components/portfolio/CategoryTabs'
import PhotoGrid from '@/components/portfolio/PhotoGrid'
import VideoCard from '@/components/portfolio/VideoCard'
import Lightbox from '@/components/portfolio/Lightbox'
import VideoLightbox from '@/components/portfolio/VideoLightbox'
import EmptyState from '@/components/portfolio/EmptyState'
import NotFound from '@/pages/NotFound'
import { getCategory } from '@/data/portfolio'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import type { GalleryLayout } from '@/types'

const editorialStyles: Record<GalleryLayout, {
  tone: 'cream' | 'blush' | 'brown'
  eyebrow: string
  arrangement: string
  frame: string
  align: 'left' | 'center'
  dark?: boolean
}> = {
  bridal: {
    tone: 'blush',
    eyebrow: 'The bridal edit',
    arrangement: 'lg:grid-cols-[0.9fr_1.1fr]',
    frame: 'aspect-[4/5] max-w-[25rem] rounded-t-[50%] rounded-b-2xl border border-rosegold/40 p-1.5',
    align: 'left',
  },
  engagement: {
    tone: 'cream',
    eyebrow: 'For the moments around “I do”',
    arrangement: 'lg:grid-cols-[0.8fr_1.2fr]',
    frame: 'aspect-[4/3] max-w-[38rem] rounded-tl-[3rem] rounded-br-[3rem] border border-rosegold/35',
    align: 'left',
  },
  party: {
    tone: 'blush',
    eyebrow: 'Occasion looks',
    arrangement: 'lg:grid-cols-[1fr_1fr]',
    frame: 'aspect-square max-w-[27rem] rounded-[2rem] border border-rosegold/35 p-1.5',
    align: 'left',
  },
  editorial: {
    tone: 'brown',
    eyebrow: 'On set & in the spotlight',
    arrangement: 'lg:grid-cols-[1.1fr_0.9fr]',
    frame: 'aspect-[4/5] max-w-[26rem] rounded-none border-y border-rosegold-light/60',
    align: 'left',
    dark: true,
  },
  hairstyling: {
    tone: 'cream',
    eyebrow: 'The finishing touch',
    arrangement: 'lg:grid-cols-[0.9fr_1.1fr]',
    frame: 'aspect-[4/5] max-w-[25rem] rounded-t-[45%] rounded-b-2xl border border-rosegold/35 p-1.5',
    align: 'left',
  },
  mehndi: {
    tone: 'blush',
    eyebrow: 'A little art, a lasting memory',
    arrangement: 'lg:grid-cols-[1fr_1fr]',
    frame: 'aspect-[4/3] max-w-[35rem] rounded-[2.5rem] border border-rosegold/35 p-1.5',
    align: 'left',
  },
}

export default function CategoryGallery() {
  const { slug } = useParams()
  const category = getCategory(slug)
  const [open, setOpen] = useState<number | null>(null)
  const [videoOpen, setVideoOpen] = useState(false)
  const reduce = useReducedMotion()
  useDocumentTitle(category?.title)
  if (!category) return <NotFound />
  const editorial = editorialStyles[category.layout]
  const featuredPhoto = category.photos[0]

  return (
    <>
      <Section tone={editorial.tone} grain size="md" className={editorial.dark ? 'text-cream' : undefined}>
        <div className={`grid items-center gap-8 sm:gap-12 ${editorial.arrangement}`}>
          <div className={editorial.align === 'center' ? 'mx-auto text-center' : ''}>
            <SectionHeading
              as="h1"
              title={category.title}
              subtitle={category.intro}
              eyebrow={editorial.eyebrow}
              tone={editorial.dark ? 'dark' : 'light'}
              align={editorial.align}
              flourish
            />
            <p className={`mt-5 text-xs uppercase tracking-[0.2em] ${editorial.dark ? 'text-cream/60' : 'text-brown/55'}`}>
              {category.photos.length} portfolio photographs
            </p>
          </div>
          {featuredPhoto && (
            <motion.button
              type="button"
              onClick={() => setOpen(0)}
              aria-label={`View featured ${category.title} photograph`}
              className={`group relative mx-auto block w-full overflow-hidden bg-cream/50 shadow-soft ${editorial.frame}`}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                width={featuredPhoto.width}
                height={featuredPhoto.height}
                decoding="async"
                className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
              />
            </motion.button>
          )}
        </div>
        <div className="mt-8"><CategoryTabs active={category.slug} /></div>
      </Section>
      <Section size="md">
        {category.photos.length > 1
          ? <PhotoGrid photos={category.photos.slice(1)} onOpen={setOpen} layout={category.layout} indexOffset={1} totalCount={category.photos.length} />
          : category.photos.length === 0 && !category.video && <EmptyState title={category.title} />}
        {category.video && (
          <div className="mt-12">
            <SectionHeading eyebrow="In motion" title={`${category.title}, in motion`} subtitle="Watch the original portfolio video." />
            <div className="mt-6 max-w-[15rem]">
              <VideoCard reel={category.video} index={0} label={`${category.title} video`} onOpen={() => setVideoOpen(true)} />
            </div>
          </div>
        )}
      </Section>
      {open !== null && <Lightbox photos={category.photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
      {videoOpen && category.video && <VideoLightbox reels={[category.video]} index={0} onClose={() => setVideoOpen(false)} onIndex={() => undefined} />}
    </>
  )
}
