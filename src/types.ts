import type { Field } from './api'

export type FieldType = Field['type']
export type City = Field['city']

/** What every field of a given size has in common. */
export interface FieldTypeInfo {
  id: FieldType
  title: string
  players: string
  recommendations: string[]
  image: string
}

export interface CityInfo {
  id: City
  name: string
  /** The field types offered in the city. */
  types: FieldType[]
  center: { lat: number; lng: number }
  addressExample: string
}

/** What the visitor has chosen to book. Without a type, the form offers every field. */
export interface BookingChoice {
  type: FieldType | ''
  fieldId: string
}
