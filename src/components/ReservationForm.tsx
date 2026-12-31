import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Alert, Box, Button, Checkbox, Container, FormControlLabel, FormHelperText, TextField, Typography } from '@mui/material'
import { fieldTypes, timeSlots } from '../data'
import { ApiError, requestBooking, type Field } from '../api'
import type { BookingChoice, FieldType } from '../types'
import type { Resource } from '../useResource'
import { pitch } from '../theme'
import { limaToday, reservationSchema, type ReservationFormValues } from '../schemas/reservation'

interface ReservationFormProps {
  fields: Resource<Field[]>
  choice: BookingChoice
  onChoiceChange: (choice: BookingChoice) => void
}

const display = '"Big Shoulders Display Variable", sans-serif'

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

const fieldPlaceholder = {
  loading: 'Cargando canchas…',
  error: 'No pudimos cargar las canchas',
  ready: 'Selecciona una cancha',
}

export default function ReservationForm({ fields, choice, onChoiceChange }: ReservationFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: { fieldId: choice.fieldId, date: '', time: '', fullName: '', phone: '', email: '', notes: '', consent: false },
  })

  const published = fields.status === 'ready' ? fields.data : []
  const offered = choice.type ? published.filter((f) => f.type === choice.type) : published
  const canBook = published.length > 0

  // The field can also be chosen from its card, so keep the form in sync.
  useEffect(() => {
    setValue('fieldId', choice.fieldId, { shouldValidate: Boolean(choice.fieldId) })
  }, [choice.fieldId, setValue])

  const reject = (error: ApiError) => {
    if (error.code === 'SLOT_TAKEN') {
      setError('time', { message: 'Ese horario ya está reservado.' }, { shouldFocus: true })
      toast.error('Ese horario ya está reservado', { description: 'Elige otra hora, otra fecha u otra cancha.' })
    } else if (error.status === 404) {
      setError('fieldId', { message: 'Esta cancha ya no está disponible.' }, { shouldFocus: true })
      toast.error('Esta cancha ya no está disponible', { description: 'Elige otra cancha.' })
    } else {
      for (const key of reservationSchema.keyof().options) {
        if (error.invalid.includes(key)) setError(key, { message: 'Revisa este dato.' })
      }
      toast.error('Revisa los datos de tu reserva', { description: 'Hay datos que no pudimos aceptar.' })
    }
  }

  const submit = handleSubmit(
    async (values) => {
      try {
        await requestBooking(values)
        toast.success('¡Solicitud enviada!', {
          description: 'Te contactaremos para confirmar la disponibilidad de tu cancha.',
        })
        reset()
        onChoiceChange({ type: '', fieldId: '' })
      } catch (error) {
        if (error instanceof ApiError && error.status < 500) return reject(error)
        toast.error('No pudimos enviar tu solicitud', { description: 'Inténtalo de nuevo en unos minutos.' })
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

            {fields.status === 'ready' && !canBook && (
              <Alert severity="info" sx={{ mb: 3 }}>
                Todavía no hay canchas publicadas. Podrás reservar en cuanto publiquemos la primera.
              </Alert>
            )}
            {fields.status === 'error' && (
              <Alert
                severity="error"
                sx={{ mb: 3 }}
                action={
                  <Button color="inherit" size="small" onClick={fields.retry}>
                    Reintentar
                  </Button>
                }
              >
                No pudimos cargar las canchas.
              </Alert>
            )}

            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Box>
                  <Box component="label" htmlFor="res-type" sx={fieldLabel}>
                    Tipo de cancha:
                  </Box>
                  <TextField
                    id="res-type"
                    select
                    fullWidth
                    size="small"
                    value={choice.type}
                    onChange={(e) => onChoiceChange({ type: e.target.value as FieldType | '', fieldId: '' })}
                    sx={inputSx}
                    slotProps={{ select: { native: true } }}
                  >
                    <option value="">Todos los tipos</option>
                    {fieldTypes.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.players})
                      </option>
                    ))}
                  </TextField>
                </Box>
                {field('fieldId', 'Cancha:', {
                  select: true,
                  disabled: !canBook,
                  ...register('fieldId', { onChange: (e) => onChoiceChange({ ...choice, fieldId: e.target.value }) }),
                  slotProps: { select: { native: true }, formHelperText: { sx: errorText } },
                  children: [
                    <option key="" value="">
                      {fields.status === 'ready' && offered.length === 0
                        ? 'No hay canchas de este tipo'
                        : fieldPlaceholder[fields.status]}
                    </option>,
                    ...offered.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    )),
                  ],
                })}
                {field('date', 'Fecha:', { type: 'date', slotProps: { htmlInput: { min: limaToday() }, formHelperText: { sx: errorText } } })}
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
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...register('consent')}
                        slotProps={{
                          input: {
                            'aria-invalid': Boolean(errors.consent),
                            'aria-describedby': errors.consent ? 'res-consent-error' : undefined,
                          },
                        }}
                        sx={{ color: pitch.chalk, '&.Mui-checked': { color: pitch.yellowCard } }}
                      />
                    }
                    label="Autorizo que Pichanga Total guarde mi nombre, celular y correo para gestionar esta reserva y contactarme."
                    sx={{ alignItems: 'flex-start', mr: 0, '& .MuiFormControlLabel-label': { pt: 1, fontWeight: 600 } }}
                  />
                  {errors.consent && (
                    <FormHelperText id="res-consent-error" error sx={errorText}>
                      {errors.consent.message}
                    </FormHelperText>
                  )}
                </Box>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    fullWidth
                    disabled={!canBook || isSubmitting}
                    sx={{ py: 1.3, fontFamily: display, fontSize: '1.5rem', textTransform: 'uppercase', borderRadius: 8 }}
                  >
                    {isSubmitting ? 'Enviando…' : 'Solicitar reserva'}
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
              backgroundImage: `linear-gradient(180deg, rgba(11,36,21,0.1), rgba(11,36,21,0.92)), url(${fieldTypes[0].image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <Typography variant="h3" sx={{ fontSize: '2.2rem', textTransform: 'uppercase', mb: 1 }}>
              Elige tu cancha
            </Typography>
            {fieldTypes.map((f) => (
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
