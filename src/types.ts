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

/** What the visitor has chosen to book. Without a type, the form offers every field. */
export interface BookingChoice {
  type: FieldType | ''
  fieldId: string
}
