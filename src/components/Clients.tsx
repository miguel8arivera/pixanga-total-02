import { Box, Container, Typography } from '@mui/material'
import { clients } from '../data'
import { pitch } from '../theme'
import ClubLogo from './ClubLogos'

export default function Clients() {
  return (
    <Box component="section" id="clientes" sx={{ bgcolor: pitch.night, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 5 }}>
          Nuestros clientes
        </Typography>
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gap: 2.5,
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' },
          }}
        >
          {clients.map((name, i) => (
            <Box
              component="li"
              key={name}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                px: 2,
                py: 3.5,
                textAlign: 'center',
                borderRadius: 3,
                bgcolor: 'rgba(242, 245, 236, 0.05)',
                border: '1px solid rgba(242, 245, 236, 0.14)',
                transition: 'transform 200ms, border-color 200ms, background-color 200ms',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: pitch.yellowCard,
                  bgcolor: 'rgba(242, 245, 236, 0.09)',
                },
                '&:hover .anim': { animationDuration: '1s !important' },
              }}
            >
              <ClubLogo index={i} />
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Big Shoulders Display Variable", sans-serif',
                  fontWeight: 700,
                  fontSize: '1.6rem',
                  lineHeight: 1.05,
                  textTransform: 'uppercase',
                }}
              >
                {name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
