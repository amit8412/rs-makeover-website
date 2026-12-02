import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { Input, Select } from '@/components/ui/Form'
import StatusBadge from '@/components/booking/StatusBadge'
import { BACKEND_ENABLED, adminAct, adminList } from '@/lib/bookingApi'
import { TIME_SLOTS, formatDate, slotLabel, type AdminBlock, type AdminBooking, type BookingStatus } from '@/lib/bookingSchema'
import NotFound from '@/pages/NotFound'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

/** Owner dashboard. The token is typed in, kept only for this browser tab, and checked on the server for every request. */
function AdminPanel() {
  useDocumentTitle('Bookings admin')
  useEffect(() => {
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'
    document.head.appendChild(m); return () => { m.remove() }
  }, [])
  const [token, setToken] = useState(() => sessionStorage.getItem('rs-admin') ?? '')
  const [authed, setAuthed] = useState(false)
  const [items, setItems] = useState<AdminBooking[]>([])
  const [blocks, setBlocks] = useState<AdminBlock[]>([])
  const [error, setError] = useState('')
  const [bd, setBd] = useState(''); const [bs, setBs] = useState('all')

  const load = useCallback(async (t: string) => {
    setError('')
    const r = await adminList(t)
    if (r.ok && r.data) { setItems(r.data.bookings); setBlocks(r.data.blocks); setAuthed(true); sessionStorage.setItem('rs-admin', t) }
    else { setAuthed(false); setError(r.status === 401 ? 'Incorrect token.' : r.error ?? 'Could not load bookings.') }
  }, [])
  useEffect(() => { if (token && BACKEND_ENABLED) void load(token) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const setStatus = async (ref: string, status: Exclude<BookingStatus, 'pending'>) => {
    const r = await adminAct(token, { action: 'set-status', ref, status })
    if (!r.ok) setError(r.error ?? 'Update failed.'); else await load(token)
  }
  const block = async (action: 'block' | 'unblock', date: string, slot: string) => {
    const r = await adminAct(token, { action, date, slot })
    if (!r.ok) setError(r.error ?? 'Update failed.'); else await load(token)
  }
  const login = (e: FormEvent) => { e.preventDefault(); void load(token) }

  return (
    <>
      <Section tone="blush" grain size="md"><SectionHeading as="h1" title="Booking requests" subtitle="Only you can approve a booking. Customers see Pending until you do." /></Section>
      <Section size="md">
        {!authed ? (
          <form onSubmit={login} className="grid max-w-md gap-6">
            <Input label="Admin token" type="password" autoComplete="current-password" value={token} onChange={(e) => setToken(e.target.value)} error={error || undefined} />
            <Button type="submit">Sign in</Button>
          </form>
        ) : (
          <div className="space-y-10">
            {error && <p role="alert" className="rounded-xl border border-red-800/30 bg-red-50 px-4 py-3 text-sm text-red-900">{error}</p>}
            <div className="grid gap-5 md:grid-cols-2">
              {items.length === 0 && <p className="text-brown/75">No requests yet.</p>}
              {items.map((b) => (
                <Card key={b.ref} className="!p-6">
                  <div className="flex items-center justify-between gap-3"><span className="font-medium">{b.ref}</span><StatusBadge status={b.status} /></div>
                  <p className="mt-3 font-display text-xl">{b.name}</p>
                  <p className="text-sm text-brown/75">{b.service} · {formatDate(b.date)} · {slotLabel(b.slot)}</p>
                  <p className="mt-1 text-sm text-brown/75">{b.location}</p>
                  <p className="mt-1 text-sm">{b.phone}{b.email && ` · ${b.email}`}</p>
                  {b.message && <p className="mt-2 text-sm italic text-brown/70">{b.message}</p>}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {b.status === 'pending' && <><Button onClick={() => void setStatus(b.ref, 'confirmed')}>Confirm</Button><Button variant="outline" onClick={() => void setStatus(b.ref, 'declined')}>Decline</Button></>}
                    {b.status === 'confirmed' && <Button variant="outline" onClick={() => void setStatus(b.ref, 'cancelled')}>Cancel</Button>}
                    <Button variant="ghost" icon={<MessageCircle size={14} />} href={`https://wa.me/91${b.phone}?text=${encodeURIComponent(`Hello ${b.name}, regarding your RS MAKEOVER request ${b.ref} for ${formatDate(b.date)}.`)}`}>WhatsApp</Button>
                  </div>
                </Card>
              ))}
            </div>
            <div>
              <h2 className="text-h3">Block a date</h2>
              <div className="mt-4 grid max-w-2xl items-end gap-6 sm:grid-cols-[1fr_1fr_auto]">
                <Input label="Date" type="date" value={bd} onChange={(e) => setBd(e.target.value)} />
                <Select label="Time" value={bs} onChange={(e) => setBs(e.target.value)}><option value="all">Whole day</option>{TIME_SLOTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</Select>
                <Button disabled={!bd} onClick={() => void block('block', bd, bs)}>Block</Button>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {blocks.map((b) => <li key={`${b.date}${b.slot}`} className="flex items-center gap-4">{formatDate(b.date)}, {b.slot === 'all' ? 'whole day' : slotLabel(b.slot)}<Button variant="ghost" onClick={() => void block('unblock', b.date, b.slot)}>Unblock</Button></li>)}
              </ul>
            </div>
          </div>
        )}
      </Section>
    </>
  )
}

/** Without the backend there is nothing to administer, so the route does not exist. */
export default function AdminBookings() {
  return BACKEND_ENABLED ? <AdminPanel /> : <NotFound />
}
