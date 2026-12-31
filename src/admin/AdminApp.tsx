import { useEffect, useState } from 'react'
import { Box, Button, CircularProgress, Container, Link, Tab, Tabs, Typography } from '@mui/material'
import { toast, Toaster } from 'sonner'
import { pitch } from '../theme'
import { endSession, getToken, onSessionEnd } from './auth'
import BookingsPanel from './BookingsPanel'
import FieldsPanel from './FieldsPanel'
import SignIn from './SignIn'

type Session = 'checking' | 'out' | 'in'

export default function AdminApp() {
  const [session, setSession] = useState<Session>('checking')
  const [tab, setTab] = useState<'fields' | 'bookings'>('fields')

  useEffect(() => {
    let active = true
    getToken().then(
      (token) => active && setSession(token ? 'in' : 'out'),
      () => active && setSession('out'),
    )
    const stop = onSessionEnd((reason) => {
      setSession('out')
      if (reason === 'refused') toast.error('Tu sesión terminó', { id: 'session', description: 'Inicia sesión de nuevo.' })
    })
    return () => {
      active = false
      stop()
    }
  }, [])

  const leave = () => {
    endSession('signed-out').catch(() => toast.error('No pudimos avisar al servidor del cierre de sesión'))
  }

  return (
    <Box sx={{ minHeight: '100svh', bgcolor: pitch.paper }}>
      <Box component="header" sx={{ bgcolor: pitch.night, color: pitch.chalk, py: 2 }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, textTransform: 'uppercase' }}>
            Administración
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Link href="#inicio" sx={{ color: pitch.chalk }}>
              Ver el sitio
            </Link>
            {session === 'in' && (
              <Button onClick={leave} variant="outlined" color="inherit" size="small">
                Cerrar sesión
              </Button>
            )}
          </Box>
        </Container>
      </Box>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {session === 'checking' && <CircularProgress aria-label="Comprobando la sesión" />}
        {session === 'out' && <SignIn onSignedIn={() => setSession('in')} />}
        {session === 'in' && (
          <>
            <Tabs value={tab} onChange={(_, value) => setTab(value)} aria-label="Secciones" sx={{ mb: 3 }}>
              <Tab value="fields" label="Canchas" id="tab-fields" aria-controls="panel-fields" />
              <Tab value="bookings" label="Reservas" id="tab-bookings" aria-controls="panel-bookings" />
            </Tabs>
            <Box role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
              {tab === 'fields' ? <FieldsPanel /> : <BookingsPanel />}
            </Box>
          </>
        )}
      </Container>
      <Toaster position="top-center" richColors />
    </Box>
  )
}
