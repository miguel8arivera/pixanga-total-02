import { Box, Container, Link, Typography } from '@mui/material'
import PlaceIcon from '@mui/icons-material/Place'
import { LogoMark } from './Logo'

// Footer neutro y oscuro: independiente de la paleta verde del resto del sitio.
const ink = {
  bg: '#101113',
  line: '#26282c',
  text: '#9a9ea6',
  strong: '#e6e7ea',
  accent: '#c9a227',
}

const links = [
  { label: 'Nuestras canchas', href: '#canchas' },
  { label: '¿Quiénes somos?', href: '#quienes-somos' },
  { label: 'Nuestros clientes', href: '#clientes' },
  { label: 'Pixangas cerca de ti', href: '#pixangas-cerca' },
  { label: 'Registra tu cancha', href: '#registra-tu-cancha' },
  { label: 'Reservar', href: '#reserva' },
]

const headingSx = {
  fontFamily: '"Big Shoulders Display Variable", sans-serif',
  fontWeight: 700,
  fontSize: '1.1rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: ink.strong,
  mb: 2,
} as const

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: ink.bg,
        // Capa oscura encima de la foto para que no quede muy iluminada y el texto se lea bien.
        backgroundImage: 'linear-gradient(rgba(10,11,13,0.78), rgba(10,11,13,0.88)), url(/footer-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: ink.text,
        pt: { xs: 7, md: 9 },
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 5, md: 8 },
            gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr 1fr' },
            pb: 6,
          }}
        >
          <Box>
            <Link
              href="#inicio"
              underline="none"
              aria-label="Pichanga Total, ir al inicio"
              sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, color: ink.strong }}
            >
              <LogoMark size={40} />
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Big Shoulders Display Variable", sans-serif',
                  fontWeight: 800,
                  fontSize: '1.8rem',
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}
              >
                PICHANGA TOTAL
              </Typography>
            </Link>
            <Typography sx={{ mt: 2, maxWidth: 360, lineHeight: 1.6 }}>
              Alquiler de canchas de fútbol en Tacna y Lima. Reserva tu horario, junta a tu equipo y a jugar.
            </Typography>
          </Box>

          <Box component="nav" aria-label="Pie de página">
            <Typography component="h2" sx={headingSx}>
              Explora
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.2 }}>
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    underline="none"
                    sx={{
                      color: ink.text,
                      transition: 'color 150ms',
                      '&:hover, &:focus-visible': { color: ink.accent },
                      '&:focus-visible': { outline: `2px solid ${ink.accent}`, outlineOffset: 3, borderRadius: 1 },
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography component="h2" sx={headingSx}>
              Ubicación
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <PlaceIcon sx={{ color: ink.accent, fontSize: 20, mt: '2px' }} />
              <Typography sx={{ lineHeight: 1.6 }}>Tacna, Perú</Typography>
            </Box>
            <Typography sx={{ mt: 1.5, lineHeight: 1.6 }}>Todos los días, de 07:00 a 23:00.</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: `1px solid ${ink.line}`,
            pt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            justifyContent: 'space-between',
            fontSize: '0.875rem',
          }}
        >
          <Typography variant="body2" sx={{ color: 'inherit' }}>
            © {new Date().getFullYear()} Pichanga Total. Todos los derechos reservados.
          </Typography>
          <Typography variant="body2" sx={{ color: 'inherit' }}>
            Hecho en Tacna
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
