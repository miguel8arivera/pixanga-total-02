import type { City, CityInfo, FieldType, FieldTypeInfo } from './types'

// Real fields come from the API (see api.ts). Owners cannot upload photos yet, so each
// field shows the photo of its type.
export const fieldTypeInfo: Record<FieldType, FieldTypeInfo> = {
  'futbol-6': {
    id: 'futbol-6',
    title: 'Fútbol 6',
    players: '6 vs 6',
    recommendations: ['Ideal para grupos pequeños', 'Lleva zapatillas de césped', 'Partidos rápidos'],
    image: '/fields/futbol-8.png',
  },
  'futbol-7': {
    id: 'futbol-7',
    title: 'Fútbol 7',
    players: '7 vs 7',
    recommendations: ['Reserva en horario nocturno', 'Lleva zapatillas de césped', 'Ideal para grupos'],
    image: '/fields/futbol-8.png',
  },
  // No city offers it: kept so the administration can show fields registered before cities existed.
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

// The API applies the same rule: keep it aligned with pixanga-total-backend/src/domain/field.ts.
export const cityInfo: Record<City, CityInfo> = {
  tacna: {
    id: 'tacna',
    name: 'Tacna',
    types: ['futbol-7', 'futbol-11'],
    center: { lat: -18.0146, lng: -70.2536 },
    addressExample: 'Av. Bolognesi 123, Tacna',
  },
  lima: {
    id: 'lima',
    name: 'Lima',
    types: ['futbol-6', 'futbol-7', 'futbol-9', 'futbol-11'],
    center: { lat: -12.0464, lng: -77.0428 },
    addressExample: 'Av. Arequipa 123, Lince',
  },
}

export const cities = Object.values(cityInfo)

export const fieldTypesIn = (city: City) => cityInfo[city].types.map((type) => fieldTypeInfo[type])

export const timeSlots = Array.from({ length: 17 }, (_, i) => `${String(i + 7).padStart(2, '0')}:00`)
