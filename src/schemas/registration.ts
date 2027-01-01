import { z } from 'zod'
import { contactShape, personName } from './contact'

export interface Coordinates {
  lat: number
  lng: number
}

// Rough bounds of Peru: enough to catch swapped values or a missing minus sign.
const PERU = { south: -18.4, north: 0, west: -81.4, east: -68.6 }

/** Reads "-18.0146, -70.2536", the format Google Maps copies. */
export function parseCoordinates(text: string): Coordinates | null {
  const match = /^\(?\s*(-?\d{1,3}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*\)?$/.exec(text.trim())
  if (!match) return null
  return { lat: Number(match[1]), lng: Number(match[2]) }
}

export function isInPeru({ lat, lng }: Coordinates): boolean {
  return lat >= PERU.south && lat <= PERU.north && lng >= PERU.west && lng <= PERU.east
}

const text = (min: number, max: number, missing: string) =>
  z.string().trim().min(min, missing).max(max, `Usa como máximo ${max} caracteres.`)

export const registrationSchema = z.object({
  businessName: text(2, 100, 'Escribe el nombre de tu negocio.'),
  contactName: personName,
  ...contactShape,
  fieldName: text(2, 100, 'Escribe el nombre de la cancha.'),
  city: z.string().min(1, 'Elige la ciudad.'),
  fieldType: z.string().min(1, 'Elige el tipo de cancha.'),
  address: text(5, 200, 'Escribe la dirección completa.'),
  location: z.string().superRefine((value, ctx) => {
    const coordinates = parseCoordinates(value)
    if (!coordinates) {
      ctx.addIssue({ code: 'custom', message: 'Indica la ubicación. Ejemplo: -18.0146, -70.2536' })
    } else if (!isInPeru(coordinates)) {
      ctx.addIssue({ code: 'custom', message: 'Ese punto está fuera del Perú. Revisa el orden y los signos.' })
    }
  }),
  consent: z.boolean().refine((v) => v, 'Necesitamos tu autorización para registrar la cancha.'),
})

export type RegistrationFormValues = z.infer<typeof registrationSchema>
