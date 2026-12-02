import { useState } from 'react'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import VideoCard from '@/components/portfolio/VideoCard'
import VideoLightbox from '@/components/portfolio/VideoLightbox'
import { REELS } from '@/data/portfolio'

const featuredReelOrder = [
  '98f57099a75e4dff8aa7310948f82426',
  'VID_20260726_225631_973',
  'IMG_2245-2',
  'VID-20251126-WA0011',
]

const featuredReels = REELS
  .filter((reel) => reel.height > reel.width && featuredReelOrder.includes(reel.id))
  .sort((left, right) => featuredReelOrder.indexOf(left.id) - featuredReelOrder.indexOf(right.id))

export default function HomeReels() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <Section id="home-reels" tone="white" size="lg">
      <SectionHeading
        eyebrow="Reels"
        title="Makeup in motion"
        subtitle="Watch the work come to life."
        flourish
      />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {featuredReels.map((reel, index) => (
          <VideoCard key={reel.id} reel={reel} index={index} onOpen={() => setActiveIndex(index)} />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button to="/reels" variant="outline">Watch all reels</Button>
      </div>
      {activeIndex !== null && <VideoLightbox reels={featuredReels} index={activeIndex} onClose={() => setActiveIndex(null)} onIndex={setActiveIndex} />}
    </Section>
  )
}
