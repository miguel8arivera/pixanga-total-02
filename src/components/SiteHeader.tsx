import { Box, Button, Link, Toolbar, Typography } from '@mui/material'
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic'
import { headerHeight, pitch } from '../theme'
import { LogoMark } from './Logo'

const navItems = [
  { label: 'Nuestras canchas', href: '#canchas' },
  { label: '¿Quiénes somos?', href: '#quienes-somos' },
  { label: 'Nuestros clientes', href: '#clientes' },
  { label: 'Pixangas cerca de ti', href: '#pixangas-cerca' },
  { label: 'Registra tu cancha', href: '#registra-tu-cancha' },
]

export default function SiteHeader() {
  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        inset: '0 0 auto 0',
        zIndex: 10,
        bgcolor: 'rgba(11, 36, 21, 0.88)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(242, 245, 236, 0.18)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2, width: '100%', minHeight: headerHeight }}>
        <Link
          href="#inicio"
          underline="none"
          aria-label="Pichanga Total, ir al inicio"
          sx={{ color: pitch.chalk, display: 'flex', alignItems: 'center', gap: 1.25 }}
        >
          <LogoMark size={44} />
          <Typography
            component="span"
            sx={{
              fontFamily: '"Big Shoulders Display Variable", sans-serif',
              fontWeight: 800,
              fontSize: { xs: '1.25rem', sm: '1.9rem' },
              letterSpacing: '0.04em',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            PICHANGA <Box component="span" sx={{ color: pitch.yellowCard }}>TOTAL</Box>
          </Typography>
        </Link>

        <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', lg: 'block' } }}>
          <Box component="ul" sx={{ display: 'flex', gap: { lg: 2, xl: 3.5 }, listStyle: 'none', m: 0, p: 0 }}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{
                    color: pitch.chalk,
                    fontFamily: '"Big Shoulders Display Variable", sans-serif',
                    fontWeight: 700,
                    fontSize: { lg: '1.05rem', xl: '1.15rem' },
                    whiteSpace: 'nowrap',
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                    py: 0.5,
                    borderBottom: '2px solid transparent',
                    transition: 'border-color 150ms',
                    '&:hover, &:focus-visible': { borderBottomColor: pitch.yellowCard },
                    '&:focus-visible': { outline: `2px solid ${pitch.yellowCard}`, outlineOffset: 4 },
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </Box>
        </Box>

        <Button href="#reserva" variant="contained" color="secondary" endIcon={<HeadsetMicIcon />}>
          Contáctanos
        </Button>
      </Toolbar>
    </Box>
  )
}
