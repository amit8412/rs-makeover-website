import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import CategoryCard from '@/components/portfolio/CategoryCard'
import { CATEGORIES } from '@/data/portfolio'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function Portfolio() {
  useDocumentTitle('Portfolio')
  return (
    <>
      <Section tone="blush" grain size="md">
        <SectionHeading as="h1" title="Portfolio" subtitle="Choose a category to see the work." flourish />
      </Section>
      <Section size="md">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((c) => <CategoryCard key={c.slug} category={c} />)}
        </div>
      </Section>
      <Section tone="blush" size="md">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <SectionHeading title="Reels & videos" subtitle="Watch the work in motion." />
          <Button to="/reels" variant="outline" size="lg">Watch reels</Button>
        </div>
      </Section>
    </>
  )
}
