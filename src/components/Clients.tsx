import { useEffect, useState } from 'react'
import { Box, Container, Typography } from '@mui/material'
import SportsSoccerOutlinedIcon from '@mui/icons-material/SportsSoccerOutlined'
import ResourceView from './ResourceView'
import { getClients, type Client } from '../api'
import { useResource } from '../useResource'
import { pitch } from '../theme'

const PER_PAGE = 3
const INTERVAL_MS = 5000

function ClientItem({ name }: Client) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 3.5, textAlign: 'center' }}>
      <SportsSoccerOutlinedIcon
        aria-hidden="true"
        sx={{ fontSize: { xs: 72, md: 112 }, p: { xs: 1.5, md: 2.5 }, borderRadius: '50%', bgcolor: pitch.stripeDark, color: pitch.yellowCard }}
      />
      <Typography
        component="span"
        sx={{
          fontFamily: '"Big Shoulders Display Variable", sans-serif',
          fontWeight: 700,
          fontSize: { xs: '1.2rem', md: '1.8rem' },
          lineHeight: 1.05,
          textTransform: 'uppercase',
          overflowWrap: 'anywhere',
        }}
      >
        {name}
      </Typography>
    </Box>
  )
}

function ClientCarousel({ clients }: { clients: Client[] }) {
  // Whole pages only, so the jump back to the start always lands on an identical view.
  const track = clients.length % PER_PAGE === 0 ? clients : [...clients, ...clients, ...clients]
  const pages = track.length / PER_PAGE
  // La lista va duplicada: se avanza de a un grupo hacia la izquierda y, al llegar al
  // inicio de la segunda copia, se salta (sin animar) al inicio de la primera, que es idéntico.
  const [page, setPage] = useState(0)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    const id = window.setInterval(() => setPage((p) => p + 1), INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (page !== pages) return
    const t = window.setTimeout(() => {
      setAnimate(false)
      setPage(0)
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    }, 1450)
    return () => window.clearTimeout(t)
  }, [page, pages])

  return (
    <Box sx={{ overflow: 'hidden' }} aria-roledescription="carrusel" aria-label="Negocios que publican sus canchas">
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'flex',
          transform: `translateX(-${page * 100}%)`,
          transition: animate ? 'transform 1400ms ease-in-out' : 'none',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        }}
      >
        {[...track, ...track].map((c, i) => (
          <Box
            component="li"
            key={`${c.name}-${i}`}
            aria-hidden={i >= clients.length || undefined}
            sx={{ flex: `0 0 ${100 / PER_PAGE}%`, boxSizing: 'border-box', p: { xs: 2, md: 5 } }}
          >
            <ClientItem name={c.name} />
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default function Clients() {
  const clients = useResource(getClients)

  return (
    <Box component="section" id="clientes" sx={{ bgcolor: pitch.night, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 5 }}>
          Nuestros clientes
        </Typography>
        <ResourceView
          resource={clients}
          loadingText="Cargando clientes…"
          errorText="No pudimos cargar esta sección. Revisa tu conexión e inténtalo de nuevo."
          emptyText="Muy pronto verás aquí los negocios que publican sus canchas con nosotros."
        >
          {(items) =>
            items.length > PER_PAGE ? (
              <ClientCarousel clients={items} />
            ) : (
              <Box
                component="ul"
                sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: { xs: 4, md: 12 } }}
              >
                {items.map((client) => (
                  <li key={client.name}>
                    <ClientItem name={client.name} />
                  </li>
                ))}
              </Box>
            )
          }
        </ResourceView>
      </Container>
    </Box>
  )
}
