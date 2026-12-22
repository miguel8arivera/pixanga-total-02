import type { FootballField } from './types'

export const fields: FootballField[] = [
  {
    id: 'futbol-8',
    name: 'Cancha Los Defensores',
    title: 'Fútbol 8',
    players: '8 vs 8',
    recommendations: ['Reserva en horario nocturno', 'Lleva zapatillas de césped', 'Ideal para grupos'],
    image: '/fields/futbol-8.png',
    rating: 4.5,
  },
  {
    id: 'futbol-9',
    name: 'Estadio Jorge Basadre',
    title: 'Fútbol 9',
    players: '9 vs 9',
    recommendations: ['Llega 15 minutos antes', 'Reserva con anticipación', 'Ideal para ligas'],
    image: '/fields/futbol-9.png',
    rating: 4,
  },
  {
    id: 'futbol-11',
    name: 'Estadio Gutiérrez',
    title: 'Fútbol 11',
    players: '11 vs 11',
    recommendations: ['Ideal para torneos', 'Reserva por bloques de 2 horas', 'Equipos completos'],
    image: '/fields/futbol-11.png',
    rating: 4.5,
  },
]

// Sample data: replace with the real client list.
export const clients = [
  { name: 'Real Madrid', logo: '/clubs/real-madrid.png' },
  { name: 'FC Barcelona', logo: '/clubs/barcelona.png' },
  { name: 'Liverpool', logo: '/clubs/liverpool.png' },
  { name: 'Arsenal', logo: '/clubs/arsenal.png' },
  { name: 'Como 1907', logo: '/clubs/como.png' },
  { name: 'Manchester United', logo: '/clubs/man-united.png' },
]

export const timeSlots = Array.from({ length: 17 }, (_, i) => `${String(i + 7).padStart(2, '0')}:00`)
