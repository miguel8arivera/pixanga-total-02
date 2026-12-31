import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Alert, Box, Button, Container, TextField, Typography } from '@mui/material'
import { fields, timeSlots } from '../data'
import type { FieldType, ReservationData } from '../types'
import { pitch } from '../theme'
import { reservationSchema, type ReservationFormValues } from '../schemas/reservation'
import { WHATSAPP_NUMBER } from '../whatsapp'

interface ReservationFormProps {
  fieldType: FieldType | ''
  onFieldTypeChange: (type: FieldType | '') => void
  onSubmit: (data: ReservationData) => void | Promise<void>
}

// Reservations are delivered through WhatsApp, so booking needs a configured number.
const BOOKING_ENABLED = Boolean(WHATSAPP_NUMBER)

const display = '"Big Shoulders Display Variable", sans-serif'
const today = () => new Date().toISOString().slice(0, 10)

const fieldLabel = {
  fontFamily: display,
  fontWeight: 700,
  fontSize: '1.15rem',
  textTransform: 'uppercase',
  display: 'block',
  mb: 0.5,
} as const

const inputSx = {
  '& .MuiOutlinedInput-root': { bgcolor: pitch.chalk, borderRadius: 1 },
  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
}

const errorText = { '&, &.Mui-error': { color: pitch.yellowCard }, fontWeight: 600, mx: 0 }

export default function ReservationForm({ fieldType, onFieldTypeChange, onSubmit }: ReservationFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: { fieldType, date: '', time: '', fullName: '', phone: '', email: '', notes: '' },
  })

  // The field type can also be chosen from the Hero and Fields sections, so keep the form in sync.
  useEffect(() => {
    setValue('fieldType', fieldType, { shouldValidate: Boolean(fieldType) })
  }, [fieldType, setValue])

  const submit = handleSubmit(
    async (values) => {
      try {
        await onSubmit(values as ReservationData)
        // The form keeps its data: the customer may come back without having sent the message.
        toast.info('Continúa en WhatsApp', {
          description: 'Pulsa "Enviar" en el chat para completar tu solicitud.',
        })
      } catch {
        toast.error('No pudimos abrir WhatsApp', { description: 'Inténtalo de nuevo en unos minutos.' })
      }
    },
    () => toast.error('Revisa los campos marcados', { description: 'Hay datos incompletos o inválidos.' }),
  )

  const field = (key: keyof ReservationFormValues, label: string, props: Record<string, unknown> = {}) => (
    <Box>
      <Box component="label" htmlFor={`res-${key}`} sx={fieldLabel}>
        {label}
      </Box>
      <TextField
        id={`res-${key}`}
        fullWidth
        size="small"
        {...register(key)}
        error={Boolean(errors[key])}
        helperText={errors[key]?.message}
        sx={inputSx}
        slotProps={{ formHelperText: { sx: errorText } }}
        {...props}
      />
    </Box>
  )

  return (
    <Box component="section" id="reserva" sx={{ mt: { xs: -8, md: -16 }, position: 'relative', zIndex: 2, pb: 2 }}>
      <Container maxWidth="md">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(11, 36, 21, 0.35)',
          }}
        >
          <Box component="form" onSubmit={submit} noValidate sx={{ bgcolor: pitch.stripeDark, color: pitch.chalk, p: { xs: 3, md: 5 } }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, textTransform: 'uppercase', textAlign: 'center', mb: 3 }}
            >
              ¡Consulta disponibilidad y reserva!
            </Typography>

            {!BOOKING_ENABLED && (
              <Alert severity="info" sx={{ mb: 3 }}>
                Las reservas online estarán disponibles pronto.
              </Alert>
            )}

            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  {field('fieldType', 'Tipo de cancha:', {
                    select: true,
                    ...register('fieldType', { onChange: (e) => onFieldTypeChange(e.target.value as FieldType | '') }),
                    slotProps: { select: { native: true }, formHelperText: { sx: errorText } },
                    children: [
                      <option key="" value="">
                        Selecciona una opción
                      </option>,
                      ...fields.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.title} ({f.players})
                        </option>
                      )),
                    ],
                  })}
                </Box>
                {field('date', 'Fecha:', { type: 'date', slotProps: { htmlInput: { min: today() }, formHelperText: { sx: errorText } } })}
                {field('time', 'Hora:', {
                  select: true,
                  slotProps: { select: { native: true }, formHelperText: { sx: errorText } },
                  children: [
                    <option key="" value="">
                      Selecciona una hora
                    </option>,
                    ...timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    )),
                  ],
                })}
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>{field('fullName', 'Nombre completo:', { autoComplete: 'name' })}</Box>
                {field('phone', 'Celular:', {
                  type: 'tel',
                  autoComplete: 'tel-national',
                  placeholder: '999 999 999',
                  slotProps: { htmlInput: { inputMode: 'numeric', maxLength: 9 }, formHelperText: { sx: errorText } },
                })}
                {field('email', 'Correo electrónico:', { type: 'email', autoComplete: 'email' })}
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  {field('notes', 'Comentarios (opcional):', { multiline: true, minRows: 2 })}
                </Box>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    fullWidth
                    disabled={!BOOKING_ENABLED || isSubmitting}
                    sx={{ py: 1.3, fontFamily: display, fontSize: '1.5rem', textTransform: 'uppercase', borderRadius: 8 }}
                  >
                    Reservar por WhatsApp
                  </Button>
                </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              flexDirection: 'column',
              justifyContent: 'flex-end',
              p: 4,
              color: pitch.chalk,
              backgroundImage: `linear-gradient(180deg, rgba(11,36,21,0.1), rgba(11,36,21,0.92)), url(${fields[0].image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <Typography variant="h3" sx={{ fontSize: '2.2rem', textTransform: 'uppercase', mb: 1 }}>
              Elige tu cancha
            </Typography>
            {fields.map((f) => (
              <Typography key={f.id} sx={{ fontWeight: 600 }}>
                {f.title} · {f.players}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
