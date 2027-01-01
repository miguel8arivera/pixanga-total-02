import { useState, type ReactNode } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Link,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material'
import { toast } from 'sonner'
import { ApiError } from '../api'
import { SessionEndedError } from './api'

interface StatusFilterProps<T extends string> {
  value: T
  options: Record<T, string>
  onChange: (value: T) => void
}

export function StatusFilter<T extends string>({ value, options, onChange }: StatusFilterProps<T>) {
  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      color="primary"
      value={value}
      onChange={(_, next: T | null) => next && onChange(next)}
      aria-label="Estado"
      sx={{ mb: 3 }}
    >
      {(Object.keys(options) as T[]).map((key) => (
        <ToggleButton key={key} value={key} sx={{ px: 2 }}>
          {options[key]}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}

export function Contact({ phone, email, name }: { phone: string; email: string; name: string }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 2, overflowWrap: 'anywhere' }}>
      <span>{name}</span>
      <Link href={`https://wa.me/51${encodeURIComponent(phone)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp de ${name}`}>
        {phone}
      </Link>
      {email && <Link href={`mailto:${encodeURIComponent(email)}`}>{email}</Link>}
    </Box>
  )
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <Box component="li" sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper', display: 'grid', gap: 1, alignContent: 'start' }}>
      {children}
    </Box>
  )
}

export function CardList({ children }: { children: ReactNode }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      {children}
    </Box>
  )
}

interface DecisionProps {
  label: string
  title: string
  detail: string
  done: string
  destructive?: boolean
  run: () => Promise<void>
  /** Runs after the decision, and also when it was refused because the list is out of date. */
  onSettled: () => void
}

/** A button that asks for confirmation: these decisions cannot be undone. */
export function Decision({ label, title, detail, done, destructive, run, onSettled }: DecisionProps) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const confirm = async () => {
    setBusy(true)
    try {
      await run()
      toast.success(done)
      onSettled()
    } catch (error) {
      // AdminApp already shows the sign-in form.
      if (error instanceof SessionEndedError) return
      if (error instanceof ApiError && error.code === 'SLOT_TAKEN') {
        toast.error('Ese horario ya tiene una reserva confirmada')
        onSettled()
      } else if (error instanceof ApiError && (error.status === 409 || error.status === 404)) {
        toast.error('Esto ya había cambiado', { description: 'Actualizamos la lista.' })
        onSettled()
      } else {
        toast.error('No pudimos guardar el cambio', { description: 'Inténtalo de nuevo.' })
      }
    } finally {
      setBusy(false)
      setOpen(false)
    }
  }

  const color = destructive ? 'error' : 'primary'
  return (
    <>
      <Button onClick={() => setOpen(true)} variant={destructive ? 'outlined' : 'contained'} color={color}>
        {label}
      </Button>
      <Dialog open={open} onClose={() => !busy && setOpen(false)}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{detail}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} disabled={busy}>
            Volver
          </Button>
          <Button onClick={confirm} disabled={busy} variant="contained" color={color}>
            {busy ? 'Guardando…' : label}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
