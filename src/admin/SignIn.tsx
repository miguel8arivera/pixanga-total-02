import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, IconButton, InputAdornment, TextField, Typography } from '@mui/material'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { LOCAL_ACCESS, requestPasswordReset, resetPassword, setNewPassword, signIn } from './auth'

const MIN_PASSWORD = 12

function explain(error: unknown): string {
  const { name = '', message = '' } = error instanceof Error ? error : {}
  if (name === 'CodeMismatchException') return 'El código no es correcto.'
  if (name === 'ExpiredCodeException') return 'El código no es válido o ya venció. Pide otro.'
  if (/expired/i.test(message)) return 'La contraseña temporal venció. Genera una nueva desde Cognito.'
  if (name === 'NotAuthorizedException' || name === 'UserNotFoundException') return 'Correo o contraseña incorrectos.'
  if (name === 'InvalidPasswordException') return `La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`
  if (name === 'LimitExceededException' || name === 'TooManyRequestsException') {
    return 'Demasiados intentos. Espera unos minutos.'
  }
  return 'No pudimos completar la operación. Inténtalo de nuevo.'
}

interface PasswordFieldProps {
  name: string
  label: string
  autoComplete: 'current-password' | 'new-password'
  helperText?: string
  minLength?: number
}

function PasswordField({ minLength, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      required
      slotProps={{
        htmlInput: { minLength, autoCapitalize: 'none', spellCheck: false },
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {visible ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  )
}

type Step = 'sign-in' | 'new-password' | 'forgot' | 'reset'

const texts: Record<Step, { title: string; intro?: string; submit: string }> = {
  'sign-in': { title: 'Inicia sesión', submit: 'Entrar' },
  'new-password': {
    title: 'Crea tu contraseña',
    intro: 'Es tu primer ingreso. Elige una contraseña para reemplazar la temporal.',
    submit: 'Guardar y entrar',
  },
  forgot: {
    title: 'Recupera tu contraseña',
    intro: 'Escribe tu correo y te enviaremos un código para crear una contraseña nueva.',
    submit: 'Enviar código',
  },
  reset: { title: 'Crea una contraseña nueva', submit: 'Cambiar contraseña' },
}

export default function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [step, setStep] = useState<Step>('sign-in')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  const goTo = (next: Step, message = '') => {
    setStep(next)
    setError('')
    setNotice(message)
  }

  const run = async (action: () => Promise<void>) => {
    setError('')
    setNotice('')
    setBusy(true)
    try {
      await action()
    } catch (cause) {
      setError(explain(cause))
    } finally {
      setBusy(false)
    }
  }

  const sendCode = async () => {
    await requestPasswordReset(email.trim())
    goTo('reset', `Si ${email.trim()} es el correo del administrador, te llegará un código. Revisa también Spam.`)
  }

  const actions: Record<Step, (value: (name: string) => string) => Promise<void>> = {
    'sign-in': async (value) => {
      if ((await signIn(email.trim(), value('password'))) === 'new-password') goTo('new-password')
      else onSignedIn()
    },
    'new-password': async (value) => {
      await setNewPassword(value('password'))
      onSignedIn()
    },
    forgot: sendCode,
    reset: async (value) => {
      await resetPassword(email.trim(), value('code').trim(), value('password'))
      goTo('sign-in', 'Tu contraseña cambió. Inicia sesión con la nueva.')
    },
  }

  const choosing = step === 'new-password' || step === 'reset'

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (name: string) => String(data.get(name) ?? '')
    if (choosing && value('password') !== value('repeat')) {
      setError('Las contraseñas no coinciden.')
      return
    }
    void run(() => actions[step](value))
  }

  const { title, intro, submit: submitLabel } = texts[step]
  return (
    <Box
      // A new form per step, so a password is never carried over to the next one.
      key={step}
      component="form"
      onSubmit={submit}
      sx={{ maxWidth: 420, mx: 'auto', mt: { xs: 2, md: 6 }, p: 4, borderRadius: 4, bgcolor: 'background.paper', display: 'grid', gap: 2.5 }}
    >
      <Typography variant="h2" sx={{ fontSize: '2.2rem', textTransform: 'uppercase' }}>
        {title}
      </Typography>
      {intro && <Typography>{intro}</Typography>}
      {notice && <Alert severity="success">{notice}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}

      {(step === 'sign-in' || step === 'forgot') && !LOCAL_ACCESS && (
        <TextField
          name="email"
          label="Correo electrónico"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoFocus
        />
      )}
      {step === 'reset' && (
        <TextField
          name="code"
          label="Código del correo"
          autoComplete="one-time-code"
          slotProps={{ htmlInput: { inputMode: 'numeric' } }}
          required
          autoFocus
        />
      )}
      {step === 'sign-in' && (
        <PasswordField
          name="password"
          label={LOCAL_ACCESS ? 'ADMIN_TOKEN del backend local' : 'Contraseña'}
          autoComplete="current-password"
          helperText={
            LOCAL_ACCESS
              ? undefined
              : '¿Es tu primer ingreso? Usa la contraseña temporal que te llegó por correo. Luego crearás la tuya.'
          }
        />
      )}
      {choosing && (
        <>
          <PasswordField
            name="password"
            label="Nueva contraseña"
            autoComplete="new-password"
            helperText={`Al menos ${MIN_PASSWORD} caracteres.`}
            minLength={MIN_PASSWORD}
          />
          <PasswordField name="repeat" label="Repite la contraseña" autoComplete="new-password" />
        </>
      )}

      <Button type="submit" variant="contained" size="large" disabled={busy}>
        {busy ? 'Un momento…' : submitLabel}
      </Button>
      {step === 'sign-in' && !LOCAL_ACCESS && (
        <Button onClick={() => goTo('forgot')} disabled={busy}>
          ¿Olvidaste tu contraseña?
        </Button>
      )}
      {step === 'reset' && (
        <Button onClick={() => void run(sendCode)} disabled={busy}>
          Enviar otro código
        </Button>
      )}
      {step !== 'sign-in' && (
        <Button onClick={() => goTo('sign-in')} disabled={busy}>
          Volver a iniciar sesión
        </Button>
      )}
    </Box>
  )
}
