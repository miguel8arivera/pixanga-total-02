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

async function get<T>(path: string, schema: z.ZodType<T>, signal: AbortSignal): Promise<T> {
  const response = await fetch(API_URL + path, { signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]) })
  if (!response.ok) throw new Error(`GET ${path} answered ${response.status}`)
  return schema.parse(await response.json())
}

export const getFields = (signal: AbortSignal) => get('/fields', z.array(fieldSchema), signal)
export const getClients = (signal: AbortSignal) => get('/clients', z.array(clientSchema), signal)
