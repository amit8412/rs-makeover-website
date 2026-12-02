/** Single source of truth for booking rules. Imported by the website and by the Netlify functions. */

export type BookingStatus = 'pending' | 'confirmed' | 'declined' | 'cancelled'

export const SERVICE_OPTIONS = [
  'Bridal Makeup',
  'Maharashtrian Bridal',
  'Engagement Makeup',
  'Engagement & Reception',
  'Party Makeup',
  'Soft Glam Makeup',
  'Party & Soft Glam',
  'Model & Editorial Makeup',
  'Hairstyling',
  'Mehndi Artistry',
] as const

export const TIME_SLOTS = [
  { value: 'early-morning', label: 'Early morning (before 8 am)' },
  { value: 'morning', label: 'Morning (8 am to 12 pm)' },
  { value: 'afternoon', label: 'Afternoon (12 pm to 4 pm)' },
  { value: 'evening', label: 'Evening (4 pm to 8 pm)' },
  { value: 'night', label: 'Night (after 8 pm)' },
] as const

export const STATUS_INFO: Record<BookingStatus, { label: string; note: string }> = {
  pending: { label: 'Pending', note: 'Waiting for Rohit to review. This is not a confirmed booking.' },
  confirmed: { label: 'Confirmed', note: 'Rohit has approved this booking.' },
  declined: { label: 'Declined', note: 'Rohit is not available for this date and time.' },
  cancelled: { label: 'Cancelled', note: 'This booking request was cancelled.' },
}

export interface BookingInput {
  name: string
  phone: string
  email: string
  service: string
  date: string // YYYY-MM-DD
  slot: string
  location: string
  message: string
}
export type FieldErrors = Partial<Record<keyof BookingInput, string>>

export interface BookingSummary { ref: string; status: BookingStatus; service: string; date: string; slot: string }
export interface AdminBooking extends BookingSummary {
  createdAt: string; updatedAt: string; name: string; phone: string; email: string; location: string; message: string
}
export interface AdminBlock { date: string; slot: string; reason: string }

const IST_MS = 5.5 * 60 * 60 * 1000
/** Today's date in India (IST) as YYYY-MM-DD, whatever the visitor's or server's timezone. */
export function todayISO(now: Date = new Date()): string {
  return new Date(now.getTime() + IST_MS).toISOString().slice(0, 10)
}

export const slotLabel = (v: string): string => TIME_SLOTS.find((s) => s.value === v)?.label ?? v

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)))
}

/** Returns the 10-digit Indian mobile number, or null if the input is not a valid one. */
export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, '').replace(/^\+/, '')
  const national = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : digits
  return /^[6-9]\d{9}$/.test(national) ? national : null
}

function validIsoDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const [y, m, d] = s.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
}

export function validateBooking(i: BookingInput, now: Date = new Date()): FieldErrors {
  const e: FieldErrors = {}
  const name = i.name.trim()
  if (!name) e.name = 'Please enter your full name.'
  else if (!/^\p{L}[\p{L}\p{M} .'-]{1,59}$/u.test(name)) e.name = 'Use letters only, between 2 and 60 characters.'

  if (!i.phone.trim()) e.phone = 'Please enter your mobile number.'
  else if (!normalizePhone(i.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number.'

  const email = i.email.trim()
  if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))) e.email = 'Enter a valid email address, or leave it empty.'

  if (!(SERVICE_OPTIONS as readonly string[]).includes(i.service)) e.service = 'Please choose a service.'

  const today = todayISO(now)
  const maxDate = `${Number(today.slice(0, 4)) + 2}${today.slice(4)}`
  if (!i.date) e.date = 'Please choose your event date.'
  else if (!validIsoDate(i.date)) e.date = 'Enter a valid date.'
  else if (i.date < today) e.date = 'The date cannot be in the past.'
  else if (i.date > maxDate) e.date = 'Please choose a date within the next two years.'

  if (!TIME_SLOTS.some((s) => s.value === i.slot)) e.slot = 'Please choose a preferred time.'

  const loc = i.location.trim()
  if (loc.length < 3) e.location = 'Please enter the event location (area and city).'
  else if (loc.length > 200) e.location = 'Please keep the location under 200 characters.'

  if (i.message.length > 500) e.message = 'Please keep the message under 500 characters.'
  return e
}

/** Official booking WhatsApp number (country code, no plus). */
export function whatsappBookingLink(number: string, i: BookingInput): string {
  const lines = [
    'Hello Rohit, I would like to request a makeup appointment with RS MAKEOVER.',
    '',
    `Name: ${i.name.trim()}`,
    `Mobile: ${normalizePhone(i.phone) ?? i.phone.trim()}`,
    ...(i.email.trim() ? [`Email: ${i.email.trim()}`] : []),
    `Service: ${i.service}`,
    `Date: ${formatDate(i.date)}`,
    `Preferred time: ${slotLabel(i.slot)}`,
    `Location: ${i.location.trim()}`,
    ...(i.message.trim() ? [`Message: ${i.message.trim()}`] : []),
    '',
    'Please let me know if this date and time is available.',
  ]
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`
}
