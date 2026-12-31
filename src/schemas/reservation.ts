import { z } from 'zod'

const limaDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Lima',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Today in Peru as YYYY-MM-DD. The UTC date is already tomorrow from 19:00 in Lima. */
export const limaToday = () => limaDate.format(new Date())

// The API applies the same rules: keep them aligned with pixanga-total-backend/src/domain.
export const reservationSchema = z.object({
  fieldId: z.string().min(1, 'Elige una cancha.'),
  date: z
    .string()
    .min(1, 'Elige una fecha.')
    .refine((v) => !v || v >= limaToday(), 'La fecha no puede ser anterior a hoy.'),
  time: z.string().min(1, 'Elige una hora.'),
  fullName: z.string().trim().min(3, 'Escribe tu nombre completo.').max(100, 'Usa como máximo 100 caracteres.'),
  phone: z.string().regex(/^9\d{8}$/, 'Ingresa un celular de 9 dígitos que empiece con 9.'),
  email: z
    .string()
    .trim()
    .max(254, 'Ingresa un correo válido.')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Ingresa un correo válido.'),
  notes: z.string().trim().max(500, 'Usa como máximo 500 caracteres.'),
  consent: z.boolean().refine((v) => v, 'Necesitamos tu autorización para registrar la reserva.'),
})

export type ReservationFormValues = z.infer<typeof reservationSchema>
