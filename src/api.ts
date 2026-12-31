import { z } from 'zod'

// The production API only accepts requests from the published site, so development uses the
// local backend (`npm run dev` in pixanga-total-backend). VITE_API_URL overrides both.
const API_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (import.meta.env.DEV ? 'http://localhost:3000' : 'https://rqlbdbihnl.execute-api.us-east-1.amazonaws.com')

const TIMEOUT_MS = 15_000

const fieldSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['futbol-8', 'futbol-9', 'futbol-11']),
  address: z.string(),
  lat: z.number(),
  lng: z.number(),
})
const clientSchema = z.object({ name: z.string() })

/** A field registered by its owner and approved by the administrator. */
export type Field = z.infer<typeof fieldSchema>
export type Client = z.infer<typeof clientSchema>

export interface BookingRequest {
  fieldId: string
  date: string
  time: string
  fullName: string
  phone: string
  email: string
  notes: string
  consent: boolean
}

export interface FieldRegistration {
  businessName: string
  contactName: string
  phone: string
  email: string
  fieldName: string
  fieldType: string
  address: string
  lat: number
  lng: number
  consent: boolean
}

const errorSchema = z.object({
  code: z.string().optional(),
  issues: z.record(z.string(), z.string()).optional(),
})

/** The API answered, but refused the request. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string | undefined
  /** Names of the rejected values, only for invalid data. */
  readonly invalid: string[]

  constructor(status: number, body: unknown) {
    super(`The API answered ${status}`)
    this.name = 'ApiError'
    const { data } = errorSchema.safeParse(body)
    this.status = status
    this.code = data?.code
    this.invalid = Object.keys(data?.issues ?? {})
  }
}

async function get<T>(path: string, schema: z.ZodType<T>, signal: AbortSignal): Promise<T> {
  const response = await fetch(API_URL + path, { signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]) })
  if (!response.ok) throw new Error(`GET ${path} answered ${response.status}`)
  return schema.parse(await response.json())
}

export const getFields = (signal: AbortSignal) => get('/fields', z.array(fieldSchema), signal)
export const getClients = (signal: AbortSignal) => get('/clients', z.array(clientSchema), signal)

async function post(path: string, data: unknown): Promise<void> {
  const response = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new ApiError(response.status, await response.json().catch(() => null))
}

export const requestBooking = (booking: BookingRequest) => post('/bookings', booking)
export const registerField = (registration: FieldRegistration) => post('/registrations', registration)
