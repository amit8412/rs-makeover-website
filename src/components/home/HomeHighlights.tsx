import { ArrowUpRight, CalendarCheck, Clock3, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import { SITE, whatsappLink } from '@/config/site'

const services = [
  { slug: 'bridal-makeup', name: 'Bridal Makeup', desc: 'A considered look for your wedding day.' },
  { slug: 'engagement-makeup', name: 'Engagement Makeup', desc: 'Polished, camera-ready occasion glam.' },
  { slug: 'party-makeup', name: 'Party Makeup', desc: 'A beautiful finish for your celebration.' },
  { slug: 'soft-glam-makeup', name: 'Soft Glam', desc: 'Fresh skin and softly defined features.' },
]
export default function HomeHighlights() {
  return <>
    <Section size="lg">
      <SectionHeading align="center" eyebrow="The services" title="Your occasion, your kind of beauty." subtitle="Thoughtful makeup artistry for the moments you want to remember." flourish />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((s, i) => <div key={s.slug} className="group flex flex-col border border-rosegold/30 bg-white/65 p-6 transition duration-500 hover:-translate-y-1 hover:shadow-soft">
        <Link to={`/services/${s.slug}`} className="block flex-1"><span className="font-display text-sm text-rosegold-deep">0{i + 1}</span><h3 className="mt-5 font-display text-2xl">{s.name}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-brown/65">{s.desc}</p><span className="mt-5 inline-flex items-center gap-2 text-sm text-rosegold-deep">Explore service <ArrowUpRight size={15} /></span></Link>
        <Button href={whatsappLink(`Hello Rohit, I would like to enquire about ${s.name}. Please let me know your availability.`)} variant="outline" className="mt-5 w-full">Enquire Now</Button>
      </div>)}</div>
      <div className="mt-9 text-center"><Button to="/services" variant="outline">Explore all services <ArrowUpRight size={15}/></Button></div>
    </Section>
    <Section tone="blush" size="md">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center"><div><SectionHeading eyebrow="A simple, personal process" title="From first message to final look." subtitle="A clear booking experience, with every appointment confirmed directly by Rohit."/><Button to="/booking" className="mt-7">Start your booking</Button></div><ol className="space-y-5">{[['01','Share your occasion','Tell us the service, event date, time and venue.'],['02','Check availability','Rohit reviews the request and gets back to you.'],['03','Receive confirmation','Your appointment is confirmed only after Rohit approves it.']].map(([n,t,d])=><li key={n} className="flex gap-5 border-b border-rosegold/25 pb-5"><span className="font-display text-2xl text-rosegold-deep">{n}</span><div><h3 className="font-display text-xl">{t}</h3><p className="mt-1 text-sm text-brown/70">{d}</p></div></li>)}</ol></div>
    </Section>
    <Section size="md">
      <div className="grid gap-5 sm:grid-cols-3"><div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-rosegold-deep"/><div><h3 className="font-display text-xl">Nagpur, Maharashtra</h3><p className="mt-1 text-sm text-brown/65">{SITE.location}</p></div></div><div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-rosegold-deep"/><div><h3 className="font-display text-xl">Studio hours</h3><p className="mt-1 text-sm text-brown/65">{SITE.hours}</p></div></div><div className="flex gap-4"><CalendarCheck className="mt-1 shrink-0 text-rosegold-deep"/><div><h3 className="font-display text-xl">Appointments</h3><p className="mt-1 text-sm text-brown/65">Advance enquiry recommended.</p></div></div></div>
    </Section>
    <Section tone="brown" size="md"><div className="mx-auto max-w-3xl text-center"><Sparkles className="mx-auto text-rosegold-light"/><p className="mt-4 text-xs uppercase tracking-[0.3em] text-rosegold-light">Let's create your look</p><h2 className="mt-3 font-display text-4xl text-cream sm:text-5xl">Your special day deserves a thoughtful touch.</h2><p className="mt-4 text-sm leading-7 text-cream/70">Share your event details and discuss your preferred makeup style with Rohit.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Button to="/booking" variant="light">Book an appointment</Button><Button href={whatsappLink()} variant="outline" className="!border-cream/50 !text-cream hover:!bg-cream hover:!text-brown">WhatsApp enquiry</Button></div></div></Section>
  </>
}
