import { z } from 'zod'
import { fieldSchema, request } from '../api'
import { endSession, getToken } from './auth'

const adminFieldSchema = fieldSchema.extend({
  createdAt: z.string(),
  owner: z
    .object({ businessName: z.string(), contactName: z.string(), phone: z.string(), email: z.string() })
    .optional(),
})

const bookingSchema = z.object({
  id: z.string(),
  fieldId: z.string(),
  date: z.string(),
  time: z.string(),
  fullName: z.string(),
  phone: z.string(),
  email: z.string(),
  notes: z.string(),
  status: z.enum(['pending', 'confirmed', 'cancelled']),
})

export type AdminField = z.infer<typeof adminFieldSchema>
export type FieldStatus = 'pending' | 'approved' | 'rejected'
export type Booking = z.infer<typeof bookingSchema> & { fieldName: string }
export type BookingStatus = Booking['status']

async function adminRequest(path: string, init: { method?: string; body?: unknown; signal?: AbortSignal } = {}) {
  const token = await getToken()
  const response = token ? await request(path, { ...init, token }) : null
  if (!response || response.status === 401) {
    await endSession('refused').catch(() => {})
    throw new SessionEndedError()
  }
  return response
}

/** The administrator has to sign in again. */
export class SessionEndedError extends Error {
  constructor() {
    super('The session has ended')
    this.name = 'SessionEndedError'
  }
}

export const listFields = (status: FieldStatus) => async (signal: AbortSignal) =>
  z.array(adminFieldSchema).parse(await (await adminRequest(`/admin/fields?status=${status}`, { signal })).json())

const listApproved = listFields('approved')

/** Bookings in calendar order, with the name of their field. Only approved fields can have bookings. */
export async function listBookings(signal: AbortSignal): Promise<Booking[]> {
  const [response, fields] = await Promise.all([adminRequest('/admin/bookings', { signal }), listApproved(signal)])
  const names = new Map(fields.map((field) => [field.id, field.name]))
  return z
    .array(bookingSchema)
    .parse(await response.json())
    .map((booking) => ({ ...booking, fieldName: names.get(booking.fieldId) ?? 'Cancha desconocida' }))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
}

export async function moderateField(id: string, status: 'approved' | 'rejected'): Promise<void> {
  await adminRequest(`/admin/fields/${encodeURIComponent(id)}`, { method: 'PATCH', body: { status } })
}

export async function decideBooking(id: string, status: 'confirmed' | 'cancelled'): Promise<void> {
  await adminRequest(`/admin/bookings/${encodeURIComponent(id)}`, { method: 'PATCH', body: { status } })
}
