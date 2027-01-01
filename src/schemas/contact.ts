import { z } from 'zod'

// The API applies the same rules: keep them aligned with pixanga-total-backend/src/domain.
export const personName = z
  .string()
  .trim()
  .min(3, 'Escribe tu nombre completo.')
  .max(100, 'Usa como máximo 100 caracteres.')

export const contactShape = {
  phone: z.string().regex(/^9\d{8}$/, 'Ingresa un celular de 9 dígitos que empiece con 9.'),
  email: z
    .string()
    .trim()
    .max(254, 'Ingresa un correo válido.')
    // Optional: an empty email is accepted.
    .regex(/^([^\s@]+@[^\s@]+\.[^\s@]+)?$/, 'Ingresa un correo válido o déjalo vacío.'),
}
