import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, TextField, Typography } from '@mui/material'
import { LOCAL_ACCESS, setNewPassword, signIn } from './auth'

const MIN_PASSWORD = 12

function explain(error: unknown): string {
  const { name = '', message = '' } = error instanceof Error ? error : {}
  if (/expired/i.test(message)) return 'La contraseña temporal venció. Genera una nueva desde Cognito.'
  if (name === 'NotAuthorizedException' || name === 'UserNotFoundException') return 'Correo o contraseña incorrectos.'
  if (name === 'InvalidPasswordException') return `La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`
  if (name === 'LimitExceededException' || name === 'TooManyRequestsException') {
    return 'Demasiados intentos. Espera unos minutos.'
  }
  return 'No pudimos iniciar sesión. Inténtalo de nuevo.'
}

export default function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [step, setStep] = useState<'sign-in' | 'new-password'>('sign-in')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (name: string) => String(data.get(name) ?? '')
    if (step === 'new-password' && value('password') !== value('repeat')) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setError('')
    setBusy(true)
    try {
      if (step === 'new-password') await setNewPassword(value('password'))
      else if ((await signIn(value('email').trim(), value('password'))) === 'new-password') {
        setStep('new-password')
        return
      }
      onSignedIn()
    } catch (cause) {
      setError(explain(cause))
    } finally {
      setBusy(false)
    }
  }

  const creating = step === 'new-password'
  return (
    <Box
      // A new form per step, so the temporary password is not carried over.
      key={step}
      component="form"
      onSubmit={submit}
      sx={{ maxWidth: 420, mx: 'auto', mt: { xs: 2, md: 6 }, p: 4, borderRadius: 4, bgcolor: 'background.paper', display: 'grid', gap: 2.5 }}
    >
      <Typography variant="h2" sx={{ fontSize: '2.2rem', textTransform: 'uppercase' }}>
        {creating ? 'Crea tu contraseña' : 'Inicia sesión'}
      </Typography>
      {creating && <Typography>Es tu primer ingreso. Elige una contraseña para reemplazar la temporal.</Typography>}
      {error && <Alert severity="error">{error}</Alert>}
      {!creating && !LOCAL_ACCESS && (
        <TextField name="email" label="Correo electrónico" type="email" autoComplete="username" required autoFocus />
      )}
      <TextField
        name="password"
        type="password"
        label={creating ? 'Nueva contraseña' : LOCAL_ACCESS ? 'ADMIN_TOKEN del backend local' : 'Contraseña'}
        autoComplete={creating ? 'new-password' : 'current-password'}
        helperText={creating ? `Al menos ${MIN_PASSWORD} caracteres.` : undefined}
        slotProps={{ htmlInput: creating ? { minLength: MIN_PASSWORD } : {} }}
        required
      />
      {creating && <TextField name="repeat" type="password" label="Repite la contraseña" autoComplete="new-password" required />}
      <Button type="submit" variant="contained" size="large" disabled={busy}>
        {busy ? 'Un momento…' : creating ? 'Guardar y entrar' : 'Entrar'}
      </Button>
    </Box>
  )
}
