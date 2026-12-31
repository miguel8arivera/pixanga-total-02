import { Box, Container, Typography } from '@mui/material'
import { pitch } from '../theme'

export default function About() {
  return (
    <Box component="section" id="quienes-somos" sx={{ bgcolor: pitch.stripeDark, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container
        maxWidth="lg"
        sx={{ display: 'grid', gap: { xs: 4, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 6fr' } }}
      >
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase' }}>
          ¿Quiénes somos?
        </Typography>
        <Box>
          <Typography sx={{ fontSize: { xs: '1.25rem', md: '1.5rem' }, fontWeight: 600, lineHeight: 1.35, color: pitch.yellowCard }}>
            Somos jugadores que se cansaron de llamar a cinco números para encontrar una cancha libre.
          </Typography>
          <Typography sx={{ mt: 2.5, fontSize: '1.05rem', maxWidth: 560 }}>
            Alquilamos canchas de fútbol 8, fútbol 9 y fútbol 11, con información clara de cada una:
            descripción, valoración de quienes ya jugaron y recomendaciones para sacarle el mejor provecho a tu reserva.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
