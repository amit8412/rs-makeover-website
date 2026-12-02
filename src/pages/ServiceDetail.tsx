import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import { getCategory } from '@/data/portfolio'
import { getServicePage } from '@/data/services'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/config/site'
import NotFound from '@/pages/NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServicePage(slug)
  const category = service ? getCategory(service.categorySlug) : undefined
  useDocumentTitle(service?.title)

  if (!service) return <NotFound />

  const cover = category?.photos.find((photo) => photo.id === service.coverPhotoId) ?? category?.photos[0]

  return (
    <>
      <Section tone="blush" grain size="md">
        <Link to="/services" className="mb-6 inline-flex items-center gap-2 text-sm text-brown/70 transition-colors hover:text-rosegold-deep">
          <ArrowLeft size={16} aria-hidden="true" /> All services
        </Link>
        <SectionHeading as="h1" title={service.title} subtitle={service.detail} flourish />
      </Section>
      <Section size="lg">
        <div className={`grid items-center gap-8 ${cover ? 'lg:grid-cols-[1fr_1fr] lg:gap-14' : 'max-w-3xl'}`}>
          {cover && <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} decoding="async" className="max-h-[42rem] w-full rounded-lg object-cover" />}
          <div>
            <p className="text-base leading-8 text-brown/75">{service.detail}</p>
            {service.price && <p className="mt-5 font-display text-2xl text-rosegold-deep">{service.price}</p>}
            <p className="mt-4 text-sm leading-7 text-brown/65">Share your event details and preferred look to discuss this service and check availability.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/booking">Request an appointment</Button>
              <Button href={whatsappLink(`Hello Rohit, I would like to enquire about ${service.title}. Please let me know your availability.`)} variant="outline">Enquire Now <ArrowUpRight size={15} /></Button>
            </div>
            {category && <Link to={`/portfolio/${category.slug}`} className="mt-6 inline-block text-sm text-rosegold-deep underline underline-offset-4">View the {category.title} portfolio</Link>}
          </div>
        </div>
      </Section>
    </>
  )
}