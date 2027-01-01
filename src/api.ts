import { z } from 'zod'

// The production API only accepts requests from the published site, so development uses the
// local backend (`npm run dev` in pixanga-total-backend). VITE_API_URL overrides both.
const API_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (import.meta.env.DEV ? 'http://localhost:3000' : 'https://rqlbdbihnl.execute-api.us-east-1.amazonaws.com')

const TIMEOUT_MS = 15_000

export const fieldSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['futbol-6', 'futbol-7', 'futbol-8', 'futbol-9', 'futbol-11']),
  city: z.enum(['tacna', 'lima']),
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
  /** Empty when the person did not give one. */
  email: string
  notes: string
  consent: boolean
}

export interface FieldRegistration {
  businessName: string
  contactName: string
  phone: string
  /** Empty when the person did not give one. */
  email: string
  fieldName: string
  fieldType: string
  city: string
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

interface RequestOptions {
  method?: string
  body?: unknown
  token?: string
  signal?: AbortSignal
}

/** Resolves with the successful answers, and with 401 so that the caller can end the session. */
export async function request(path: string, { method = 'GET', body, token, signal }: RequestOptions = {}): Promise<Response> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const headers = new Headers()
  if (body !== undefined) headers.set('content-type', 'application/json')
  if (token) headers.set('authorization', `Bearer ${token}`)
  const response = await fetch(API_URL + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })
  if (!response.ok && !(token && response.status === 401)) {
    throw new ApiError(response.status, await response.json().catch(() => null))
  }
  return response
}

export const getFields = async (signal: AbortSignal) =>
  z.array(fieldSchema).parse(await (await request('/fields', { signal })).json())
export const getClients = async (signal: AbortSignal) =>
  z.array(clientSchema).parse(await (await request('/clients', { signal })).json())

export async function requestBooking(booking: BookingRequest): Promise<void> {
  await request('/bookings', { method: 'POST', body: booking })
}
export async function registerField(registration: FieldRegistration): Promise<void> {
  await request('/registrations', { method: 'POST', body: registration })
}
