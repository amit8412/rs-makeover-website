import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { CATEGORIES } from '@/data/portfolio'
import { PUBLISHED_SERVICE_PAGES } from '@/data/services'
import { whatsappLink } from '@/config/site'

export default function Services() {
  useDocumentTitle('Services')
  return <>
    <Section tone="blush" grain size="md"><SectionHeading as="h1" eyebrow="The RS Makeover experience" title="Artistry for every occasion." subtitle="Explore services and discuss a look suited to your event, outfit and preferences." flourish /></Section>
    <Section size="lg">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PUBLISHED_SERVICE_PAGES.map((service) => {
          const category = CATEGORIES.find((item) => item.slug === service.categorySlug)
          const cover = category?.photos.find((photo) => photo.id === service.coverPhotoId) ?? category?.photos[0]
          return <Card key={service.slug} variant="framed" className="overflow-hidden !p-0">
            <Link to={`/services/${service.slug}`} className="group block">
              {cover && <div className="aspect-[5/3] overflow-hidden bg-blush"><img src={cover.thumb} alt={cover.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>}
              <div className="p-6 sm:p-7"><div className="flex items-start justify-between gap-3"><h2 className="font-display text-2xl sm:text-3xl">{service.title}</h2><ArrowUpRight size={17} className="mt-1 shrink-0 text-rosegold-deep" /></div><p className="mt-3 text-sm leading-7 text-brown/75">{service.detail}</p>{service.price && <p className="mt-4 text-sm font-medium text-rosegold-deep">{service.price}</p>}</div>
            </Link>
            <div className="px-6 pb-6 sm:px-7">
              <Button href={whatsappLink(`Hello Rohit, I would like to enquire about ${service.title}. Please let me know your availability.`)} variant="outline" className="w-full">Enquire Now</Button>
            </div>
          </Card>
        })}
      </div>
    </Section>
    <Section tone="blush" size="md"><SectionHeading title="Discuss your appointment" subtitle="Share your event date, location and preferred look with Rohit."/><div className="mt-8 flex flex-wrap gap-4"><Button to="/booking">Request an appointment</Button><Button to="/portfolio" variant="outline">View portfolio</Button></div></Section>
  </>
}
