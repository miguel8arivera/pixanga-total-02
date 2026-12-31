import { z } from 'zod'
import { fieldTypes } from '../data'

const today = () => new Date().toISOString().slice(0, 10)
const fieldIds = fieldTypes.map((f) => f.id) as [string, ...string[]]

export const reservationSchema = z.object({
  fieldType: z.string().refine((v) => fieldIds.includes(v), 'Elige el tipo de cancha.'),
  date: z
    .string()
    .min(1, 'Elige una fecha.')
    .refine((v) => !v || v >= today(), 'La fecha no puede ser anterior a hoy.'),
  time: z.string().min(1, 'Elige una hora.'),
  fullName: z.string().trim().min(3, 'Escribe tu nombre completo.'),
  phone: z.string().regex(/^9\d{8}$/, 'Ingresa un celular de 9 dígitos que empiece con 9.'),
  email: z.string().regex(/^\S+@\S+\.\S+$/, 'Ingresa un correo válido.'),
  notes: z.string(),
})

export type ReservationFormValues = z.infer<typeof reservationSchema>
