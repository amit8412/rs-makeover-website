import { validateBooking, normalizePhone, formatDate, slotLabel, type BookingInput } from '../../src/lib/bookingSchema'
import { bookings, clientId, json, newRef, notifyOwner, slotTaken, type BookingRecord } from './_lib'

const MAX_PER_HOUR = 5

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  const raw = await req.text()
  if (raw.length > 6000) return json({ error: 'Request too large' }, 413)
  let body: Record<string, unknown>
  try { body = JSON.parse(raw) as Record<string, unknown> } catch { return json({ error: 'Invalid request' }, 400) }

  // Anti-spam: honeypot field must be empty, and a human takes more than 2 seconds to fill the form.
  if (typeof body.website === 'string' && body.website) return json({ error: 'Invalid request' }, 400)
  if (typeof body.startedAt !== 'number' || Date.now() - body.startedAt < 2000) return json({ error: 'Please try again.' }, 400)

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '')
  const input: BookingInput = { name: str('name'), phone: str('phone'), email: str('email'), service: str('service'), date: str('date'), slot: str('slot'), location: str('location'), message: str('message') }
  const errors = validateBooking(input)
  if (Object.keys(errors).length) return json({ error: 'Please check the highlighted fields.', errors }, 422)

  const s = bookings()
  const rlKey = `rl:${clientId(req)}:${new Date().toISOString().slice(0, 13)}`
  const used = Number(((await s.get(rlKey, { type: 'json' })) as number | null) ?? 0)
  if (used >= MAX_PER_HOUR) return json({ error: 'Too many requests. Please try again later or use WhatsApp.' }, 429)
  await s.setJSON(rlKey, used + 1)

  if (await slotTaken(s, input.date, input.slot)) return json({ error: 'That date and time is already booked. Please choose another.' }, 409)

  const now = new Date().toISOString()
  const record: BookingRecord = {
    ref: newRef(), createdAt: now, updatedAt: now, status: 'pending',
    name: input.name.trim(), phone: normalizePhone(input.phone) as string, email: input.email.trim(),
    service: input.service, date: input.date, slot: input.slot, location: input.location.trim(), message: input.message.trim(),
  }
  const saved = await s.setJSON(`booking:${record.ref}`, record, { onlyIfNew: true })
  if (!saved.modified) return json({ error: 'Please try again.' }, 500)

  await notifyOwner(
    `New booking request ${record.ref}: ${record.service}`,
    `${record.name} (${record.phone})\n${record.service}\n${formatDate(record.date)}, ${slotLabel(record.slot)}\n${record.location}\n${record.message}\n\nReview it at /admin/bookings`,
  )
  return json({ ref: record.ref, status: record.status, service: record.service, date: record.date, slot: record.slot }, 201)
}
