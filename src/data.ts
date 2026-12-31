import type { FieldType, FieldTypeInfo } from './types'

// Real fields come from the API (see api.ts). Owners cannot upload photos yet, so each
// field shows the photo of its type.
export const fieldTypeInfo: Record<FieldType, FieldTypeInfo> = {
  'futbol-8': {
    id: 'futbol-8',
    title: 'Fútbol 8',
    players: '8 vs 8',
    recommendations: ['Reserva en horario nocturno', 'Lleva zapatillas de césped', 'Ideal para grupos'],
    image: '/fields/futbol-8.png',
  },
  'futbol-9': {
    id: 'futbol-9',
    title: 'Fútbol 9',
    players: '9 vs 9',
    recommendations: ['Llega 15 minutos antes', 'Reserva con anticipación', 'Ideal para ligas'],
    image: '/fields/futbol-9.png',
  },
  'futbol-11': {
    id: 'futbol-11',
    title: 'Fútbol 11',
    players: '11 vs 11',
    recommendations: ['Ideal para torneos', 'Reserva por bloques de 2 horas', 'Equipos completos'],
    image: '/fields/futbol-11.png',
  },
}

export const fieldTypes = Object.values(fieldTypeInfo)

export const timeSlots = Array.from({ length: 17 }, (_, i) => `${String(i + 7).padStart(2, '0')}:00`)
