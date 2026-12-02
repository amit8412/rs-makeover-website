import { useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { Input } from '@/components/ui/Form'
import StatusBadge from '@/components/booking/StatusBadge'
import { BACKEND_ENABLED, cancelBooking, fetchStatus } from '@/lib/bookingApi'
import { STATUS_INFO, formatDate, slotLabel, type BookingSummary } from '@/lib/bookingSchema'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/config/site'

export default function BookingStatus() {
  useDocumentTitle('Check booking status')
  const [ref, setRef] = useState('')
  const [phone4, setPhone4] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [found, setFound] = useState<BookingSummary | null>(null)

  const look = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setFound(null)
    if (!/^RSM-[A-Z0-9]{6}$/i.test(ref.trim()) || !/^\d{4}$/.test(phone4.trim())) return setError('Enter your reference (like RSM-AB12CD) and the last 4 digits of your mobile number.')
    setBusy(true)
    const r = await fetchStatus(ref.trim().toUpperCase(), phone4.trim())
    setBusy(false)
    if (r.ok && r.data) setFound(r.data); else setError(r.error ?? 'No matching request found.')
  }
  const cancel = async () => {
    if (!found || !window.confirm('Cancel this booking request?')) return
    setBusy(true)
    const r = await cancelBooking(found.ref, phone4.trim())
    setBusy(false)
    if (r.ok && r.data) setFound(r.data); else setError(r.error ?? 'Could not cancel. Please message Rohit on WhatsApp.')
  }

  return (
    <>
      <Section tone="blush" grain size="md"><SectionHeading as="h1" title="Booking status" subtitle="Check whether Rohit has approved your request." flourish /></Section>
      <Section size="md">
        <Card className="mx-auto max-w-xl !p-6 sm:!p-10">
          {!BACKEND_ENABLED ? (
            <div className="text-center">
              <p className="text-lead text-brown/75">Online status tracking is not switched on yet. Rohit will reply to your request on WhatsApp or by phone.</p>
              <Button href={whatsappLink('Hello Rohit, I would like to check my booking request.')} icon={<MessageCircle size={16} />} className="mt-6">Ask on WhatsApp</Button>
            </div>
          ) : (
            <form onSubmit={look} noValidate className="grid gap-7">
              <Input label="Reference" placeholder="RSM-AB12CD" value={ref} onChange={(e) => setRef(e.target.value)} />
              <Input label="Last 4 digits of your mobile" inputMode="numeric" maxLength={4} value={phone4} onChange={(e) => setPhone4(e.target.value)} />
              {error && <p role="alert" className="text-sm text-red-900">{error}</p>}
              <Button type="submit" size="lg" disabled={busy}>{busy ? 'Checking…' : 'Check status'}</Button>
              {found && (
                <div role="status" className="rounded-[1.25rem] border border-rosegold/30 bg-cream p-6 text-center">
                  <StatusBadge status={found.status} />
                  <p className="mt-3 text-sm text-brown/75">{STATUS_INFO[found.status].note}</p>
                  <p className="mt-4 text-sm">{found.service}, {formatDate(found.date)}, {slotLabel(found.slot)}</p>
                  {(found.status === 'pending' || found.status === 'confirmed') && <Button variant="ghost" onClick={cancel} className="mt-3">Cancel this request</Button>}
                </div>
              )}
            </form>
          )}
        </Card>
      </Section>
    </>
  )
}
