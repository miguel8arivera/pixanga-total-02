import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Container, TextField, Typography } from '@mui/material'
import { fields, timeSlots } from '../data'
import type { FieldType, ReservationData } from '../types'
import { pitch } from '../theme'

interface ReservationFormProps {
  fieldType: FieldType | ''
  onFieldTypeChange: (type: FieldType | '') => void
  onSubmit: (data: ReservationData) => void
}

type Errors = Partial<Record<keyof ReservationData, string>>

const display = '"Big Shoulders Display Variable", sans-serif'
const today = () => new Date().toISOString().slice(0, 10)

function validate(data: ReservationData): Errors {
  const errors: Errors = {}
  if (!data.fieldType) errors.fieldType = 'Elige el tipo de cancha.'
  if (!data.date) errors.date = 'Elige una fecha.'
  else if (data.date < today()) errors.date = 'La fecha no puede ser anterior a hoy.'
  if (!data.time) errors.time = 'Elige una hora.'
  if (data.fullName.trim().length < 3) errors.fullName = 'Escribe tu nombre completo.'
  if (!/^9\d{8}$/.test(data.phone)) errors.phone = 'Ingresa un celular de 9 dígitos que empiece con 9.'
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Ingresa un correo válido.'
  return errors
}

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
  const [values, setValues] = useState({ date: '', time: '', fullName: '', phone: '', email: '', notes: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const data: ReservationData = { fieldType, ...values }
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit(data)
    setSent(true)
  }

  const field = (
    key: keyof ReservationData,
    label: string,
    props: Record<string, unknown> = {},
    value?: string,
    onChange?: (e: { target: { value: string } }) => void,
  ) => (
    <Box>
      <Box component="label" htmlFor={`res-${key}`} sx={fieldLabel}>
        {label}
      </Box>
      <TextField
        id={`res-${key}`}
        fullWidth
        size="small"
        value={value ?? values[key as keyof typeof values]}
        onChange={onChange ?? set(key as keyof typeof values)}
        error={Boolean(errors[key])}
        helperText={errors[key]}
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
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ bgcolor: pitch.stripeDark, color: pitch.chalk, p: { xs: 3, md: 5 } }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, textTransform: 'uppercase', textAlign: 'center', mb: 3 }}
            >
              ¡Consulta disponibilidad y reserva!
            </Typography>

            {sent ? (
              <Alert severity="success" sx={{ fontWeight: 600 }}>
                Recibimos tu solicitud. Te contactaremos para confirmar la disponibilidad de tu cancha.
              </Alert>
            ) : (
              <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  {field(
                    'fieldType',
                    'Tipo de cancha:',
                    {
                      select: true,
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
                    },
                    fieldType,
                    (e) => onFieldTypeChange(e.target.value as FieldType | ''),
                  )}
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
                    sx={{ py: 1.3, fontFamily: display, fontSize: '1.5rem', textTransform: 'uppercase', borderRadius: 8 }}
                  >
                    Solicitar reserva
                  </Button>
                </Box>
              </Box>
            )}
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
