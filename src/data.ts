import type { FootballField } from './types'

export const fields: FootballField[] = [
  {
    id: '1',
    title: 'Green Arena',
    description: 'Synthetic turf 7-a-side pitch with floodlights and covered stands.',
    recommendations: ['Book evening slots', 'Bring turf shoes', 'Free parking'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    rating: 4.5,
  },
  {
    id: '2',
    title: 'Estadio Central',
    description: 'Natural grass 11-a-side field, ideal for tournaments and weekend leagues.',
    recommendations: ['Arrive 20 min early', 'Showers available'],
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
    rating: 4,
  },
  {
    id: '3',
    title: 'La Cancha del Barrio',
    description: 'Small indoor futsal court with a friendly atmosphere and a snack bar.',
    recommendations: ['Great for groups', 'Cash only at the bar', 'Rent balls on site'],
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800',
    rating: 3.5,
  },
]
