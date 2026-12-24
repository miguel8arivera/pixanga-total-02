export type FieldType = 'futbol-8' | 'futbol-9' | 'futbol-11'

export interface FootballField {
  id: FieldType
  name: string
  title: string
  players: string
  recommendations: string[]
  image: string
  rating: number
}

export interface ReservationData {
  fieldType: FieldType | ''
  date: string
  time: string
  fullName: string
  phone: string
  email: string
  notes: string
}
