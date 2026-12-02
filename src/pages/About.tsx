import { Instagram, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { INSTAGRAM_URL, whatsappLink } from '@/config/site'
export default function About() {
  useDocumentTitle('About RS MAKEOVER')
  return <>
    <Section tone="blush" grain size="md"><SectionHeading as="h1" eyebrow="The artist behind the look" title="Beauty, thoughtfully brought to life." subtitle="RS MAKEOVER is the makeup artistry brand of Rohit Shivvanshi, based in Nagpur, Maharashtra." flourish /></Section>
    <Section size="lg"><div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]"><div className="relative mx-auto max-w-md"><img src="/brand/poster.webp" alt="RS MAKEOVER brand artwork" className="w-full rounded-2xl shadow-soft" /></div><div><p className="text-xs uppercase tracking-[0.28em] text-rosegold-deep">RS MAKEOVER · MAKEUP ARTISTRY</p><h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">By Rohit Shivvanshi</h2><p className="mt-6 text-base leading-8 text-brown/75">From bridal and engagement makeup to party and soft-glam looks, the focus is on creating a finish that feels considered, elegant and suited to the occasion.</p><p className="mt-4 text-base leading-8 text-brown/75">Every appointment begins with understanding the event, outfit, preferred style and timing. Get in touch to discuss the look you have in mind and check availability.</p><div className="mt-8 flex flex-wrap gap-3"><Button to="/booking">Book an appointment</Button><Button href={INSTAGRAM_URL} variant="outline" icon={<Instagram size={16}/>}>Instagram</Button></div></div></div></Section>
    <Section tone="brown" size="md"><div className="grid gap-8 md:grid-cols-3"><div><Sparkles className="text-rosegold-light"/><h3 className="mt-4 font-display text-2xl text-cream">Personalised looks</h3><p className="mt-2 text-sm leading-7 text-cream/70">A look planned around your occasion and preferences.</p></div><div><MapPin className="text-rosegold-light"/><h3 className="mt-4 font-display text-2xl text-cream">Nagpur, Maharashtra</h3><p className="mt-2 text-sm leading-7 text-cream/70">Serving clients from Nagpur. Share your venue when enquiring.</p></div><div><MessageCircle className="text-rosegold-light"/><h3 className="mt-4 font-display text-2xl text-cream">Let's talk</h3><p className="mt-2 text-sm leading-7 text-cream/70">Message directly to discuss dates and services.</p><a className="mt-3 inline-block text-sm text-rosegold-light underline" href={whatsappLink()}>WhatsApp Rohit</a></div></div></Section>
  </>
}
