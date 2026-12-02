import { useState } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import VideoCard from '@/components/portfolio/VideoCard'
import VideoLightbox from '@/components/portfolio/VideoLightbox'
import { REELS } from '@/data/portfolio'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function Reels() {
  useDocumentTitle('Reels & Videos')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  return (
    <>
      <Section tone="blush" grain size="md">
        <SectionHeading as="h1" eyebrow="Makeup in motion" title="Reels & videos" subtitle="A closer look at the work, straight from the original portfolio." flourish />
      </Section>
      <Section size="md">
        <div className="grid grid-flow-dense grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {REELS.map((reel, index) => (
            <VideoCard key={reel.id} reel={reel} index={index} onOpen={() => setActiveIndex(index)} />
          ))}
        </div>
      </Section>
      {activeIndex !== null && <VideoLightbox reels={REELS} index={activeIndex} onClose={() => setActiveIndex(null)} onIndex={setActiveIndex} />}
    </>
  )
}
