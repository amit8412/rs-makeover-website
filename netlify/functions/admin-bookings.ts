import { blockKey, bookings, json, safeEqual, slotKey, slotTaken, type BookingRecord } from './_lib'
import type { AdminBlock } from '../../src/lib/bookingSchema'

/** Owner-only. Every call needs `Authorization: Bearer <ADMIN_TOKEN>`, where ADMIN_TOKEN is a Netlify environment variable. */
function authorised(req: Request): Response | null {
  const expected = process.env.ADMIN_TOKEN
  if (!expected || expected.length < 16) return json({ error: 'Admin access is not configured.' }, 503)
  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '')
  return given && safeEqual(given, expected) ? null : json({ error: 'Unauthorised' }, 401)
}

export default async (req: Request): Promise<Response> => {
  const denied = authorised(req)
  if (denied) return denied
  const s = bookings()

  if (req.method === 'GET') {
    const { blobs } = await s.list({ prefix: 'booking:' })
    const list = (await Promise.all(blobs.map((b) => s.get(b.key, { type: 'json' })))) as BookingRecord[]
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    const blocks: AdminBlock[] = []
    for (const b of (await s.list({ prefix: 'block:' })).blobs) {
      const [, date, slot] = b.key.split(':')
      const v = (await s.get(b.key, { type: 'json' })) as { reason?: string } | null
      blocks.push({ date, slot, reason: v?.reason ?? '' })
    }
    return json({ bookings: list, blocks })
  }

  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  let b: Record<string, string>
  try { b = (await req.json()) as Record<string, string> } catch { return json({ error: 'Invalid request' }, 400) }

  if (b.action === 'block' || b.action === 'unblock') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date ?? '') || !/^[a-z-]{3,20}$/.test(b.slot ?? '')) return json({ error: 'Invalid date or time' }, 400)
    if (b.action === 'block') await s.setJSON(blockKey(b.date, b.slot), { reason: String(b.reason ?? '').slice(0, 100) })
    else await s.delete(blockKey(b.date, b.slot))
    return json({ ok: true })
  }

  if (b.action === 'set-status' && ['confirmed', 'declined', 'cancelled'].includes(b.status ?? '')) {
    const rec = (await s.get(`booking:${b.ref}`, { type: 'json' })) as BookingRecord | null
    if (!rec) return json({ error: 'Booking not found' }, 404)
    if (b.status === 'confirmed') {
      if (await slotTaken(s, rec.date, rec.slot, rec.ref)) return json({ error: 'That date and time is blocked or already confirmed for someone else.' }, 409)
      // onlyIfNew makes the lock atomic, so two requests can never both be confirmed for one slot.
      const lock = await s.setJSON(slotKey(rec.date, rec.slot), { ref: rec.ref }, { onlyIfNew: true })
      const held = lock.modified || ((await s.get(slotKey(rec.date, rec.slot), { type: 'json' })) as { ref: string } | null)?.ref === rec.ref
      if (!held) return json({ error: 'That slot was just confirmed for someone else.' }, 409)
    } else {
      const lock = (await s.get(slotKey(rec.date, rec.slot), { type: 'json' })) as { ref: string } | null
      if (lock?.ref === rec.ref) await s.delete(slotKey(rec.date, rec.slot))
    }
    rec.status = b.status as BookingRecord['status']; rec.updatedAt = new Date().toISOString()
    await s.setJSON(`booking:${rec.ref}`, rec)
    return json({ ok: true })
  }
  return json({ error: 'Invalid request' }, 400)
}
