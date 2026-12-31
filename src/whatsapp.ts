import { fields } from './data'
import type { ReservationData } from './types'

// Business number with country code, digits only (e.g. "51999999999").
// While this is empty, the WhatsApp button stays hidden and online booking stays disabled.
export const WHATSAPP_NUMBER: string = ''

export function whatsAppUrl(message?: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${url}?text=${encodeURIComponent(message)}` : url
}

export function reservationMessage(data: ReservationData) {
  const field = fields.find((f) => f.id === data.fieldType)
  const lines = [
    '¡Hola! Quiero reservar una cancha:',
    `Cancha: ${field ? `${field.title} (${field.players})` : data.fieldType}`,
    `Fecha: ${data.date.split('-').reverse().join('/')}`,
    `Hora: ${data.time}`,
    `Nombre: ${data.fullName}`,
    `Celular: ${data.phone}`,
    `Correo: ${data.email}`,
  ]
  if (data.notes.trim()) lines.push(`Comentarios: ${data.notes.trim()}`)
  return lines.join('\n')
}
