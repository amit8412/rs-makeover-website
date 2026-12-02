import { getStore } from '@netlify/blobs'
import { createHash, timingSafeEqual } from 'node:crypto'
import type { BookingStatus } from '../../src/lib/bookingSchema'

export interface BookingRecord {
  ref: string; createdAt: string; updatedAt: string; status: BookingStatus
  name: string; phone: string; email: string; service: string; date: string; slot: string; location: string; message: string
}

/** Data lives in Netlify Blobs, configured automatically on Netlify. No database credentials are needed. */
export const bookings = () => getStore({ name: 'bookings', consistency: 'strong' })
export type Store = ReturnType<typeof bookings>

export const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })

export const slotKey = (date: string, slot: string) => `slot:${date}:${slot}` // lock created when Rohit confirms
export const blockKey = (date: string, slot: string) => `block:${date}:${slot}` // dates Rohit marks unavailable

export function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest())
}

export function newRef(): string {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  return 'RSM-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => alphabet[x % alphabet.length]).join('')
}

/** A slot is taken if Rohit blocked it, or a different booking is already confirmed there. */
export async function slotTaken(s: Store, date: string, slot: string, exceptRef?: string): Promise<boolean> {
  const [all, one, lock] = await Promise.all([
    s.get(blockKey(date, 'all'), { type: 'json' }),
    s.get(blockKey(date, slot), { type: 'json' }),
    s.get(slotKey(date, slot), { type: 'json' }),
  ])
  if (all || one) return true
  return Boolean(lock) && (lock as { ref: string }).ref !== exceptRef
}

export function clientId(req: Request): string {
  const ip = req.headers.get('x-nf-client-connection-ip') ?? req.headers.get('x-forwarded-for') ?? 'unknown'
  return createHash('sha256').update(ip).digest('hex').slice(0, 24)
}

/** Optional email alert to Rohit via Resend. Does nothing unless all three env vars are set. */
export async function notifyOwner(subject: string, text: string): Promise<void> {
  const { RESEND_API_KEY: key, NOTIFY_EMAIL: to, FROM_EMAIL: from } = process.env
  if (!key || !to || !from) return
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text }),
    })
  } catch { /* an email failure must never lose the booking */ }
}
