import type { FootballField } from './types'

export const fields: FootballField[] = [
  {
    id: 'futbol-8',
    title: 'Fútbol 8',
    players: '8 vs 8',
    description:
      'Cancha de césped sintético con buena iluminación, ideal para partidos entre amigos y campeonatos de oficina.',
    recommendations: ['Reserva en horario nocturno', 'Lleva zapatillas de césped', 'Ideal para grupos'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    rating: 4.5,
  },
  {
    id: 'futbol-9',
    title: 'Fútbol 9',
    players: '9 vs 9',
    description:
      'El punto medio perfecto: más espacio que una cancha de 8 y partidos más dinámicos que en una de 11.',
    recommendations: ['Llega 15 minutos antes', 'Reserva con anticipación', 'Ideal para ligas'],
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
    rating: 4,
  },
  {
    id: 'futbol-11',
    title: 'Fútbol 11',
    players: '11 vs 11',
    description:
      'Cancha de tamaño reglamentario para torneos, entrenamientos de clubes y partidos de fin de semana.',
    recommendations: ['Ideal para torneos', 'Reserva por bloques de 2 horas', 'Equipos completos'],
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
    rating: 4.5,
  },
]

// Sample data: replace with the real client list.
export const clients = [
  'Club Atlético Norte',
  'Racing Barrio',
  'Deportivo Aurora',
  'FC Los Pinos',
  'Unión Costera',
]

export const timeSlots = Array.from({ length: 17 }, (_, i) => `${String(i + 7).padStart(2, '0')}:00`)
