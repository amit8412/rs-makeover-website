import { lazy, Suspense } from 'react'
import Hero from '@/components/home/Hero'
import BridalEdit from '@/components/home/BridalEdit'
import CircularPortfolio from '@/components/home/CircularPortfolio'
import HomeReels from '@/components/home/HomeReels'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const MakeupBrushScene = lazy(() => import('@/components/3d/MakeupBrushScene'))

export default function Home() {
  useDocumentTitle()
  return (
    <div className="relative isolate">
      <Suspense fallback={null}><MakeupBrushScene /></Suspense>
      <div className="relative z-10">
        <Hero />
        <CircularPortfolio />
        <BridalEdit />
        <HomeReels />
        <div aria-hidden="true" className="h-28 bg-gradient-to-b from-blush via-[#f0d7ca] to-cream sm:h-40" />
      </div>
    </div>
  )
}
