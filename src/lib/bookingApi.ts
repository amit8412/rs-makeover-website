import type { AdminBlock, AdminBooking, BookingInput, BookingStatus, BookingSummary, FieldErrors } from '@/lib/bookingSchema'

/** True only when the site is built with VITE_BOOKING_BACKEND=true and the Netlify functions are deployed. */
export const BACKEND_ENABLED = import.meta.env.VITE_BOOKING_BACKEND === 'true'

export interface ApiResult<T> { ok: boolean; status: number; data?: T; error?: string; errors?: FieldErrors }

async function call<T>(url: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { ...init, headers: { 'content-type': 'application/json', ...(init?.headers ?? {}) } })
    let body: Record<string, unknown> = {}
    try { body = (await res.json()) as Record<string, unknown> } catch { /* non-JSON response */ }
    if (res.ok) return { ok: true, status: res.status, data: body as T }
    return { ok: false, status: res.status, error: typeof body.error === 'string' ? body.error : 'Something went wrong. Please try again.', errors: body.errors as FieldErrors | undefined }
  } catch {
    return { ok: false, status: 0, error: 'Could not reach the server. Check your connection, or book on WhatsApp.' }
  }
}

export const createBooking = (input: BookingInput, extra: { website: string; startedAt: number }) =>
  call<BookingSummary>('/api/booking-create', { method: 'POST', body: JSON.stringify({ ...input, ...extra }) })

export const checkAvailability = (date: string, slot: string) =>
  call<{ available: boolean }>(`/api/booking-availability?date=${encodeURIComponent(date)}&slot=${encodeURIComponent(slot)}`)

export const fetchStatus = (ref: string, phone4: string) =>
  call<BookingSummary>(`/api/booking-status?ref=${encodeURIComponent(ref)}&phone4=${encodeURIComponent(phone4)}`)

export const cancelBooking = (ref: string, phone4: string) =>
  call<BookingSummary>('/api/booking-status', { method: 'POST', body: JSON.stringify({ ref, phone4, action: 'cancel' }) })

const auth = (token: string) => ({ authorization: `Bearer ${token}` })
export const adminList = (token: string) =>
  call<{ bookings: AdminBooking[]; blocks: AdminBlock[] }>('/api/admin-bookings', { headers: auth(token) })
export const adminAct = (token: string, body: { action: 'set-status'; ref: string; status: Exclude<BookingStatus, 'pending'> } | { action: 'block' | 'unblock'; date: string; slot: string; reason?: string }) =>
  call<{ ok: true }>('/api/admin-bookings', { method: 'POST', headers: auth(token), body: JSON.stringify(body) })
