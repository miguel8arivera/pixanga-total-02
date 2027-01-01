import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Box, Button, Container, Link, TextField, Typography } from '@mui/material'
import MyLocationIcon from '@mui/icons-material/MyLocation'
import { ApiError, registerField } from '../api'
import { cities, cityInfo, fieldTypesIn } from '../data'
import type { City } from '../types'
import {
  isInPeru,
  parseCoordinates,
  registrationSchema,
  type RegistrationFormValues,
} from '../schemas/registration'
import { pitch } from '../theme'
import { ConsentCheckbox, fieldLabel, FullRow, helperText, inputSx, phoneInput, submitSx } from './FormControls'

const steps = [
  'Completa los datos de tu negocio y de tu cancha.',
  'Revisamos la información y te contactamos.',
  'Publicamos tu cancha para que reciba reservas.',
]

function currentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 15_000 }),
  )
}

export default function RegistrationForm() {
  const [locating, setLocating] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      businessName: '',
      contactName: '',
      phone: '',
      email: '',
      fieldName: '',
      city: '',
      fieldType: '',
      address: '',
      location: '',
      consent: false,
    },
  })

  const city = watch('city') as City | ''
  const coordinates = parseCoordinates(watch('location'))
  const point = coordinates && isInPeru(coordinates) ? coordinates : null

  const locate = async () => {
    setLocating(true)
    try {
      const { coords } = await currentPosition()
      setValue('location', `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`, { shouldValidate: true })
    } catch {
      toast.error('No pudimos obtener tu ubicación', {
        description: 'Revisa el permiso de ubicación o pega las coordenadas de Google Maps.',
      })
    } finally {
      setLocating(false)
    }
  }

  const reject = (error: ApiError) => {
    for (const key of registrationSchema.keyof().options) {
      const names = key === 'location' ? ['lat', 'lng'] : [key]
      if (names.some((name) => error.invalid.includes(name))) setError(key, { message: 'Revisa este dato.' })
    }
    toast.error('Revisa los datos de tu cancha', { description: 'Hay datos que no pudimos aceptar.' })
  }

  const submit = handleSubmit(
    async ({ location, ...values }) => {
      const position = parseCoordinates(location)
      if (!position) return
      try {
        await registerField({ ...values, ...position })
        toast.success('¡Recibimos tu cancha!', {
          description: 'La revisaremos y te contactaremos antes de publicarla.',
        })
        reset()
      } catch (error) {
        if (error instanceof ApiError && error.status < 500) return reject(error)
        toast.error('No pudimos registrar tu cancha', { description: 'Inténtalo de nuevo en unos minutos.' })
      }
    },
    () => toast.error('Revisa los campos marcados', { description: 'Hay datos incompletos o inválidos.' }),
  )

  const field = (key: keyof RegistrationFormValues, label: string, props: Record<string, unknown> = {}, hint?: string) => (
    <Box>
      <Box component="label" htmlFor={`reg-${key}`} sx={fieldLabel}>
        {label}
      </Box>
      <TextField
        id={`reg-${key}`}
        fullWidth
        size="small"
        {...register(key)}
        error={Boolean(errors[key])}
        helperText={errors[key]?.message ?? hint}
        sx={inputSx}
        slotProps={{ formHelperText: { sx: helperText } }}
        {...props}
      />
    </Box>
  )

  return (
    <Box component="section" id="registra-tu-cancha" sx={{ bgcolor: pitch.paper, py: { xs: 8, md: 12 } }}>
      <Container
        maxWidth="lg"
        sx={{ display: 'grid', gap: { xs: 4, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '2fr 3fr' }, alignItems: 'start' }}
      >
        <Box>
          <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 3 }}>
            Registra tu cancha
          </Typography>
          <Typography sx={{ fontSize: '1.15rem', mb: 3 }}>
            ¿Tienes una cancha en Tacna o en Lima? Publícala aquí para que los equipos la encuentren y pidan su horario.
          </Typography>
          <Box component="ol" sx={{ m: 0, pl: 3, display: 'grid', gap: 1.5, fontWeight: 600 }}>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={submit}
          noValidate
          aria-label="Registra tu cancha"
          sx={{
            bgcolor: pitch.stripeDark,
            color: pitch.chalk,
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            boxShadow: '0 24px 60px rgba(11, 36, 21, 0.35)',
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          }}
        >
          {field('businessName', 'Nombre del negocio:', { autoComplete: 'organization' })}
          {field('contactName', 'Persona de contacto:', { autoComplete: 'name' })}
          {field('phone', 'Celular:', phoneInput)}
          {field('email', 'Correo electrónico (opcional):', { type: 'email', autoComplete: 'email' })}
          <FullRow>{field('fieldName', 'Nombre de la cancha:')}</FullRow>
          {field('city', 'Ciudad:', {
            select: true,
            // Each city offers its own types, so the previous one may not be valid.
            ...register('city', { onChange: () => setValue('fieldType', '') }),
            slotProps: { select: { native: true }, formHelperText: { sx: helperText } },
            children: [
              <option key="" value="">
                Selecciona una ciudad
              </option>,
              ...cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              )),
            ],
          })}
          {field('fieldType', 'Tipo de cancha:', {
            select: true,
            slotProps: { select: { native: true }, formHelperText: { sx: helperText } },
            children: [
              <option key="" value="">
                {city ? 'Selecciona una opción' : 'Elige primero la ciudad'}
              </option>,
              ...(city ? fieldTypesIn(city) : []).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.players})
                </option>
              )),
            ],
          })}
          <FullRow>{field('address', 'Dirección:', { placeholder: cityInfo[city || 'tacna'].addressExample })}</FullRow>
          <FullRow>
            {field(
              'location',
              'Ubicación en el mapa:',
              { placeholder: '-18.0146, -70.2536' },
              'En Google Maps, mantén presionado el punto de tu cancha y copia las coordenadas. Si estás en la cancha, usa tu ubicación.',
            )}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mt: 1.5 }}>
              <Button
                onClick={locate}
                disabled={locating}
                variant="outlined"
                color="inherit"
                startIcon={<MyLocationIcon />}
                sx={{ '&.Mui-disabled': { color: pitch.chalk, borderColor: 'currentColor', opacity: 0.7 } }}
              >
                {locating ? 'Buscando…' : 'Usar mi ubicación'}
              </Button>
              {point && (
                <Link
                  href={`https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: pitch.yellowCard, fontWeight: 700 }}
                >
                  Comprobar el punto en Google Maps
                </Link>
              )}
            </Box>
          </FullRow>
          <FullRow>
            <ConsentCheckbox
              id="reg-consent"
              label="Autorizo que Pichanga Total guarde mis datos de contacto para revisar este registro y contactarme. El nombre del negocio y los datos de la cancha serán públicos si se aprueba."
              checked={watch('consent')}
              error={errors.consent?.message}
              registration={register('consent')}
            />
          </FullRow>
          <FullRow>
            <Button type="submit" variant="contained" color="secondary" size="large" fullWidth disabled={isSubmitting} sx={submitSx}>
              {isSubmitting ? 'Enviando…' : 'Registrar cancha'}
            </Button>
          </FullRow>
        </Box>
      </Container>
    </Box>
  )
}
