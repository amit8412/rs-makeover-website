import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import BookingForm, { type BookingResult } from '@/components/booking/BookingForm'
import BookingSuccess from '@/components/booking/BookingSuccess'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/config/site'

const steps = [
  ['Send your request', 'Share your date, time, location and the look you want.'],
  ['Rohit reviews it', 'He checks his availability for that date and time.'],
  ['You get a reply', 'Your booking is confirmed only after Rohit approves it, on your mobile number.'],
] as const

export default function Booking() {
  useDocumentTitle('Book an appointment')
  const reduce = useReducedMotion()
  const [result, setResult] = useState<BookingResult | null>(null)
  const done = (r: BookingResult) => { setResult(r); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) }

  return (
    <>
      <Section tone="blush" grain size="md">
        <SectionHeading as="h1" title="Book your appointment" subtitle="Send a request and Rohit will confirm availability. Nothing is booked until he approves it." flourish />
      </Section>
      <Section size="md">
        <div className="grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
          <aside className="space-y-8">
            <ol className="space-y-6">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rosegold-deep/50 font-display text-lg text-rosegold-deep">{i + 1}</span>
                  <div><h3 className="font-display text-xl">{t}</h3><p className="mt-1 text-sm text-brown/75">{d}</p></div>
                </li>
              ))}
            </ol>
            <Card variant="framed" className="!p-6">
              <p className="font-display text-xl font-semibold">Prefer to chat?</p>
              <p className="mt-1 text-sm text-brown/75">Message Rohit directly on WhatsApp, {WHATSAPP_DISPLAY}.</p>
              <Button href={whatsappLink()} variant="outline" icon={<MessageCircle size={16} />} className="mt-4">Open WhatsApp</Button>
            </Card>
          </aside>
          <Card className="!p-6 sm:!p-10">
            <AnimatePresence mode="wait">
              <motion.div key={result ? 'done' : 'form'} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                {result ? <BookingSuccess result={result} onAnother={() => setResult(null)} /> : <BookingForm onDone={done} />}
              </motion.div>
            </AnimatePresence>
          </Card>
        </div>
      </Section>
    </>
  )
}
