import { useState, type FormEvent } from 'react'
import { CalendarDays } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import ImageFrame from '@/components/ui/ImageFrame'
import Divider from '@/components/ui/Divider'
import { Input, Select, Textarea } from '@/components/ui/Form'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { SITE } from '@/config/site'

const swatches = [
  ['Blush Peach', '#FBE8E0', 'bg-blush'],
  ['Rose Gold', '#B87345', 'bg-rosegold'],
  ['Rose Gold Deep (text)', '#8F5430', 'bg-rosegold-deep'],
  ['Deep Brown', '#3B1A12', 'bg-brown'],
  ['Light Cream', '#FFF5F0', 'bg-cream'],
  ['White', '#FFFFFF', 'bg-white'],
] as const

type Values = { name: string; phone: string; service: string; message: string }

export default function DesignSystem() {
  useDocumentTitle('Design system')
  const [v, setV] = useState<Values>({ name: '', phone: '', service: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const [sent, setSent] = useState(false)
  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))

  function submit(e: FormEvent) {
    e.preventDefault()
    const next: Partial<Record<keyof Values, string>> = {}
    if (!v.name.trim()) next.name = 'Enter your name'
    if (v.phone.replace(/\D/g, '').length < 10) next.phone = 'Enter a 10-digit phone number'
    if (!v.service) next.service = 'Choose a service'
    setErrors(next)
    setSent(Object.keys(next).length === 0)
  }

  return (
    <>
      <Section tone="blush" grain size="md">
        <SectionHeading as="h1" title="Design system" subtitle="Every style used across the RS Makeover website. This page is for testing only." flourish />
      </Section>

      <Section size="md">
        <SectionHeading title="Colour" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map(([name, hex, cls]) => (
            <div key={name}>
              <div className={`h-24 rounded-xl border border-rosegold/30 ${cls}`} />
              <p className="mt-2 text-sm font-normal">{name}</p>
              <p className="text-xs text-brown/60">{hex}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" size="md">
        <SectionHeading title="Typography" />
        <div className="mt-8 space-y-6">
          <p className="text-display-xl">Where beauty meets artistry</p>
          <p className="text-display">Bridal makeup, composed</p>
          <p className="text-h2">Section heading in Cormorant Garamond</p>
          <p className="font-display text-h3">Card heading, a little quieter</p>
          <p className="max-w-xl text-lead">Lead paragraph in Inter Light. Clear, short lines that stay under eighty characters.</p>
          <p className="max-w-xl">Body copy in Inter. Bridal, Maharashtrian bridal, party and editorial makeup in {SITE.location}.</p>
          <p className="text-display-xl text-gold-grad">Rose gold</p>
        </div>
      </Section>

      <Section size="md">
        <SectionHeading title="Buttons" />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button>Book appointment</Button>
          <Button variant="outline">Explore portfolio</Button>
          <Button variant="ghost">Read more</Button>
          <Button icon={<CalendarDays size={16} />}>With icon</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section tone="brown" grain size="md">
        <SectionHeading tone="dark" title="On dark surfaces" subtitle="Velvet brown with a fine grain, used for the footer and one feature band per page." flourish />
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="light">Book appointment</Button>
          <Button variant="light" size="lg">Large</Button>
        </div>
      </Section>

      <Section size="md">
        <SectionHeading title="Cards" />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <Card interactive><h3 className="text-h3">Plain</h3><p className="mt-2 text-sm text-brown/75">Hairline border on soft white. Lifts on hover when interactive.</p></Card>
          <Card variant="framed"><h3 className="text-h3">Framed</h3><p className="mt-2 text-sm text-brown/75">A double hairline, echoing the ring in the logo.</p></Card>
          <Card variant="dark"><h3 className="text-h3 !text-cream">Dark</h3><p className="mt-2 text-sm text-cream/80">For a single highlighted offer or note.</p></Card>
        </div>
      </Section>

      <Section tone="blush" grain size="md">
        <SectionHeading title="Image frames" subtitle="Placeholders until real portfolio photos are added." />
        <div className="mt-10 grid items-end gap-10 sm:grid-cols-3">
          <ImageFrame variant="arch" alt="Arch frame placeholder" src={SITE.assets.poster} />
          <ImageFrame variant="oval" alt="Oval frame placeholder" />
          <ImageFrame variant="rect" alt="Rectangle frame placeholder" />
        </div>
        <Divider className="mt-14" />
      </Section>

      <Section tone="white" size="md">
        <SectionHeading title="Form" subtitle="Preview only. Nothing is sent." />
        <form onSubmit={submit} noValidate className="mt-8 grid max-w-3xl gap-8 sm:grid-cols-2">
          <Input label="Name" autoComplete="name" value={v.name} onChange={set('name')} error={errors.name} />
          <Input label="Phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} error={errors.phone} hint="We reply on WhatsApp or call" />
          <Select label="Service" value={v.service} onChange={set('service')} error={errors.service} wrapperClassName="sm:col-span-2">
            <option value="">Select a service</option>
            {SITE.services.map((s) => <option key={s}>{s}</option>)}
          </Select>
          <Textarea label="Message" value={v.message} onChange={set('message')} wrapperClassName="sm:col-span-2" hint="Event date, venue and look you have in mind" />
          <div className="sm:col-span-2">
            <Button type="submit" size="lg">Send enquiry</Button>
            {sent && <p role="status" className="mt-4 text-sm text-rosegold-deep">Form is valid. This is a preview, so nothing was sent.</p>}
          </div>
        </form>
      </Section>
    </>
  )
}
