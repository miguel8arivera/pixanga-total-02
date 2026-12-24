import { useEffect, useState } from 'react'
import { Box, Container, Typography } from '@mui/material'
import { clients } from '../data'
import { pitch } from '../theme'

const PER_PAGE = 3
const INTERVAL_MS = 5000
const pages = Math.ceil(clients.length / PER_PAGE)

export default function Clients() {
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
  }, [page])

  return (
    <Box component="section" id="clientes" sx={{ bgcolor: pitch.night, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 5 }}>
          Nuestros clientes
        </Typography>
        <Box sx={{ overflow: 'hidden' }} aria-roledescription="carrusel" aria-label="Clubes que confían en nosotros">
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
            {[...clients, ...clients].map((c, i) => (
              <Box
                component="li"
                key={`${c.name}-${i}`}
                sx={{ flex: `0 0 ${100 / PER_PAGE}%`, boxSizing: 'border-box', p: { xs: 2, md: 5 } }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    px: { xs: 1, md: 2 },
                    py: 3.5,
                    textAlign: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={c.logo}
                    alt={`Escudo de ${c.name}`}
                    sx={{ width: { xs: 120, md: 200 }, height: { xs: 120, md: 200 }, objectFit: 'contain', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))' }}
                  />
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: '"Big Shoulders Display Variable", sans-serif',
                      fontWeight: 700,
                      fontSize: { xs: '1.2rem', md: '1.8rem' },
                      lineHeight: 1.05,
                      textTransform: 'uppercase',
                    }}
                  >
                    {c.name}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
