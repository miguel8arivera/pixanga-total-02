import type { FieldType } from './types'

export interface LatLng {
  lat: number
  lng: number
}

export interface FieldLocation {
  id: string
  name: string
  fieldType: FieldType
  position: LatLng
}

export const TACNA_CENTER: LatLng = { lat: -18.0146, lng: -70.2536 }

// Test points around Tacna's city centre. Replace them with the fields
// registered in the backend once that exists.
export const fieldLocations: FieldLocation[] = [
  { id: 'demo-1', name: 'Pixanga demo 1', fieldType: 'futbol-8', position: { lat: -18.0066, lng: -70.2463 } },
  { id: 'demo-2', name: 'Pixanga demo 2', fieldType: 'futbol-9', position: { lat: -18.023, lng: -70.249 } },
  { id: 'demo-3', name: 'Pixanga demo 3', fieldType: 'futbol-11', position: { lat: -18.012, lng: -70.265 } },
]
