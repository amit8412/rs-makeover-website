import { Instagram, Mail, MapPin, MessageCircle, Phone, Clock3 } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { INSTAGRAM_URL, SITE, WHATSAPP_DISPLAY, whatsappLink } from '@/config/site'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.location)}`
export default function Contact() {
  useDocumentTitle('Contact RS MAKEOVER')
  return <>
    <Section tone="blush" grain size="md"><SectionHeading as="h1" title="Let's talk about your look." subtitle="For bookings, availability and service enquiries, connect with Rohit directly." flourish /></Section>
    <Section size="md"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <Card variant="framed"><MessageCircle className="text-rosegold-deep"/><h2 className="mt-4 text-h3">WhatsApp</h2><p className="mt-1 text-sm text-brown/75">{WHATSAPP_DISPLAY}</p><Button href={whatsappLink()} className="mt-5">Chat now</Button></Card>
      <Card variant="framed"><Instagram className="text-rosegold-deep"/><h2 className="mt-4 text-h3">Instagram</h2><p className="mt-1 text-sm text-brown/75">@{SITE.contact.instagram}</p><Button href={INSTAGRAM_URL} variant="outline" className="mt-5">Follow</Button></Card>
      <Card variant="framed"><Mail className="text-rosegold-deep"/><h2 className="mt-4 text-h3">Email</h2><p className="mt-1 break-all text-sm text-brown/75">{SITE.contact.email}</p><Button href={`mailto:${SITE.contact.email}`} variant="outline" className="mt-5">Send email</Button></Card>
      <Card variant="framed"><MapPin className="text-rosegold-deep"/><h2 className="mt-4 text-h3">Location</h2><p className="mt-1 text-sm text-brown/75">{SITE.location}</p><Button href={mapUrl} variant="outline" className="mt-5">Open directions</Button></Card>
      <Card variant="framed"><Clock3 className="text-rosegold-deep"/><h2 className="mt-4 text-h3">Working hours</h2><p className="mt-1 text-sm text-brown/75">{SITE.hours}</p><p className="mt-2 text-xs text-brown/55">Appointment confirmation required.</p></Card>
      <Card variant="framed"><Phone className="text-rosegold-deep"/><h2 className="mt-4 text-h3">Call</h2><p className="mt-1 text-sm text-brown/75">{WHATSAPP_DISPLAY}</p><Button href={`tel:${SITE.contact.phone}`} className="mt-5">Call now</Button></Card>
    </div></Section>
  </>
}
