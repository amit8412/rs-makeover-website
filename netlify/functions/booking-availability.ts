import { bookings, json, slotTaken } from './_lib'

export default async (req: Request): Promise<Response> => {
  const u = new URL(req.url)
  const date = u.searchParams.get('date') ?? ''
  const slot = u.searchParams.get('slot') ?? ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^[a-z-]{3,20}$/.test(slot)) return json({ error: 'Invalid request' }, 400)
  return json({ available: !(await slotTaken(bookings(), date, slot)) })
}
