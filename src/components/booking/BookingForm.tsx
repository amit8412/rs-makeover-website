import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Form'
import { BACKEND_ENABLED, checkAvailability, createBooking } from '@/lib/bookingApi'
import { SERVICE_OPTIONS, TIME_SLOTS, todayISO, validateBooking, whatsappBookingLink, type BookingInput, type BookingSummary, type FieldErrors } from '@/lib/bookingSchema'
import { SITE } from '@/config/site'

export type BookingResult =
  | { kind: 'server'; input: BookingInput; summary: BookingSummary }
  | { kind: 'whatsapp'; input: BookingInput; link: string }

const empty: BookingInput = { name: '', phone: '', email: '', service: '', date: '', slot: '', location: '', message: '' }

export default function BookingForm({ onDone }: { onDone: (r: BookingResult) => void }) {
  const [v, setV] = useState<BookingInput>(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [busy, setBusy] = useState(false)
  const [serverError, setServerError] = useState('')
  const [taken, setTaken] = useState(false)
  const honey = useRef<HTMLInputElement>(null)
  const startedAt = useRef(Date.now())
  const form = useRef<HTMLFormElement>(null)
  const set = (k: keyof BookingInput) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  // Only when a real availability system is configured: warn before submitting a slot that is already taken.
  useEffect(() => {
    setTaken(false)
    if (!BACKEND_ENABLED || !v.date || !v.slot) return
    let live = true
    void checkAvailability(v.date, v.slot).then((r) => { if (live && r.ok && r.data) setTaken(!r.data.available) })
    return () => { live = false }
  }, [v.date, v.slot])

  const validate = (): boolean => {
    const e = validateBooking(v)
    setErrors(e)
    if (Object.keys(e).length) {
      setTimeout(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0)
      return false
    }
    return true
  }

  const viaWhatsApp = () => {
    if (!validate()) return
    const link = whatsappBookingLink(SITE.contact.whatsapp, v)
    onDone({ kind: 'whatsapp', input: v, link })
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setServerError('')
    if (!BACKEND_ENABLED) return viaWhatsApp()
    if (!validate() || taken) return
    setBusy(true)
    const r = await createBooking(v, { website: honey.current?.value ?? '', startedAt: startedAt.current })
    setBusy(false)
    if (r.ok && r.data) return onDone({ kind: 'server', input: v, summary: r.data })
    if (r.errors) setErrors(r.errors)
    if (r.status === 409) setTaken(true)
    setServerError(r.error ?? 'Something went wrong. Please try again.')
  }

  const count = Object.keys(errors).filter((k) => errors[k as keyof BookingInput]).length

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-describedby="form-status">
      <div id="form-status" role="alert" className="sm:col-span-2">
        {count > 0 && <p className="rounded-xl border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900">Please fix {count === 1 ? 'the highlighted field' : `${count} highlighted fields`} to continue.</p>}
        {serverError && <p className="mt-3 rounded-xl border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900">{serverError}</p>}
      </div>

      <Input label="Full name" name="name" autoComplete="name" value={v.name} onChange={set('name')} error={errors.name} />
      <Input label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" value={v.phone} onChange={set('phone')} error={errors.phone} />
      <Input label="Email (optional)" name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} error={errors.email} wrapperClassName="sm:col-span-2" />
      <Select label="Makeup service" name="service" value={v.service} onChange={set('service')} error={errors.service} wrapperClassName="sm:col-span-2">
        <option value="">Select a service</option>
        {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
      </Select>
      <Input label="Event date" name="date" type="date" min={todayISO()} value={v.date} onChange={set('date')} error={errors.date} />
      <Select label="Preferred time" name="slot" value={v.slot} onChange={set('slot')} error={errors.slot ?? (taken ? 'This date and time is already booked. Please choose another.' : undefined)}>
        <option value="">Select a time</option>
        {TIME_SLOTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </Select>
      <Input label="Event location" name="location" autoComplete="street-address" placeholder="Venue or area, city" value={v.location} onChange={set('location')} error={errors.location} wrapperClassName="sm:col-span-2" />
      <Textarea label="Additional message (optional)" name="message" value={v.message} onChange={set('message')} error={errors.message} hint="Look you have in mind, number of people, anything else" wrapperClassName="sm:col-span-2" />

      {/* Honeypot: hidden from people, filled by bots */}
      <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        {BACKEND_ENABLED ? (
          <>
            <Button type="submit" size="lg" disabled={busy || taken} className="w-full sm:w-auto">{busy ? 'Sending…' : 'Send booking request'}</Button>
            <Button variant="outline" size="lg" icon={<MessageCircle size={16} />} onClick={viaWhatsApp} className="w-full sm:w-auto">Book on WhatsApp</Button>
          </>
        ) : (
          <Button type="submit" size="lg" icon={<MessageCircle size={16} />} className="w-full sm:w-auto">Request on WhatsApp</Button>
        )}
      </div>
    </form>
  )
}
