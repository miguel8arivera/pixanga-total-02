import type { Field } from './api'

export type FieldType = Field['type']

/** What every field of a given size has in common. */
export interface FieldTypeInfo {
  id: FieldType
  title: string
  players: string
  recommendations: string[]
  image: string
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
