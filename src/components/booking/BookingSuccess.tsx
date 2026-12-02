import { Check, MessageCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Divider from '@/components/ui/Divider'
import StatusBadge from '@/components/booking/StatusBadge'
import type { BookingResult } from '@/components/booking/BookingForm'
import { formatDate, slotLabel } from '@/lib/bookingSchema'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/config/site'

/** Follow-up screen: WhatsApp requests are not saved until sent; server requests remain pending until approved. */
export default function BookingSuccess({ result, onAnother }: { result: BookingResult; onAnother: () => void }) {
  const { input } = result
  const server = result.kind === 'server'
  const rows: Array<[string, string]> = [
    ['Name', input.name.trim()], ['Service', input.service], ['Date', formatDate(input.date)],
    ['Preferred time', slotLabel(input.slot)], ['Location', input.location.trim()],
  ]
  return (
    <div className="text-center" role="status" aria-live="polite">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-rosegold/50 text-rosegold-deep">{server ? <Check size={26} /> : <MessageCircle size={26} />}</span>
      <h2 className="mt-5 text-h2">{server ? 'Request received' : 'One last step: send it on WhatsApp'}</h2>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {server && <StatusBadge status="pending" />}
        {server && <span className="text-sm tracking-wide text-brown/70">Reference <strong className="font-medium text-brown">{result.summary.ref}</strong></span>}
      </div>
      <p className="mx-auto mt-5 max-w-md text-lead text-brown/75">
        {server
          ? 'Your request has been sent to Rohit. It is not confirmed yet. You will hear back on your mobile number once he approves it.'
          : 'WhatsApp should have opened with your details filled in. Tap send to deliver the request to Rohit. Until you send it, nothing has reached him, and this site does not save your request.'}
      </p>

      <dl className="mx-auto mt-8 max-w-md divide-y divide-rosegold/20 rounded-[1.25rem] border border-rosegold/30 bg-white/70 text-left text-sm">
        {rows.map(([k, val]) => (
          <div key={k} className="flex justify-between gap-6 px-5 py-3"><dt className="text-brown/60">{k}</dt><dd className="text-right font-normal">{val}</dd></div>
        ))}
      </dl>

      <Divider className="my-8" />
      <p className="mx-auto max-w-md text-sm text-brown/70">
        {server ? 'To speed things up you can also message Rohit directly.' : 'Did WhatsApp not open? Use the button below.'}{' '}
        Official number: {WHATSAPP_DISPLAY}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href={result.kind === 'whatsapp' ? result.link : whatsappLink()} icon={<MessageCircle size={16} />}>{server ? 'Message on WhatsApp' : 'Open WhatsApp'}</Button>
        {server && <Button to="/booking/status" variant="outline">Check status</Button>}
        <Button variant="ghost" onClick={onAnother}>Make another request</Button>
      </div>
    </div>
  )
}
