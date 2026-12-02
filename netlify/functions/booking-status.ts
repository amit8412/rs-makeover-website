import { bookings, json, notifyOwner, safeEqual, slotKey, type BookingRecord } from './_lib'

/** Customers look up a request with its reference AND the last 4 digits of their mobile. Wrong guesses all look the same. */
async function find(ref: string, phone4: string): Promise<BookingRecord | null> {
  if (!/^RSM-[A-Z0-9]{6}$/.test(ref) || !/^\d{4}$/.test(phone4)) return null
  const rec = (await bookings().get(`booking:${ref}`, { type: 'json' })) as BookingRecord | null
  return rec && safeEqual(rec.phone.slice(-4), phone4) ? rec : null
}
const view = (r: BookingRecord) => ({ ref: r.ref, status: r.status, service: r.service, date: r.date, slot: r.slot })
const notFound = () => json({ error: 'No matching request found. Check the reference and the last 4 digits of your mobile.' }, 404)

export default async (req: Request): Promise<Response> => {
  const s = bookings()
  if (req.method === 'GET') {
    const u = new URL(req.url)
    const rec = await find((u.searchParams.get('ref') ?? '').toUpperCase(), u.searchParams.get('phone4') ?? '')
    return rec ? json(view(rec)) : notFound()
  }
  if (req.method === 'POST') {
    let b: { ref?: string; phone4?: string; action?: string }
    try { b = (await req.json()) as typeof b } catch { return json({ error: 'Invalid request' }, 400) }
    const rec = await find(String(b.ref ?? '').toUpperCase(), String(b.phone4 ?? ''))
    if (!rec) return notFound()
    if (b.action !== 'cancel') return json({ error: 'Invalid request' }, 400)
    if (rec.status !== 'pending' && rec.status !== 'confirmed') return json({ error: 'This request can no longer be cancelled.' }, 409)
    const wasConfirmed = rec.status === 'confirmed'
    rec.status = 'cancelled'; rec.updatedAt = new Date().toISOString()
    await s.setJSON(`booking:${rec.ref}`, rec)
    if (wasConfirmed) {
      const lock = (await s.get(slotKey(rec.date, rec.slot), { type: 'json' })) as { ref: string } | null
      if (lock?.ref === rec.ref) await s.delete(slotKey(rec.date, rec.slot)) // free the slot again
    }
    await notifyOwner(`Booking ${rec.ref} cancelled by customer`, `${rec.name} cancelled ${rec.service} on ${rec.date}.`)
    return json(view(rec))
  }
  return json({ error: 'Method not allowed' }, 405)
}
