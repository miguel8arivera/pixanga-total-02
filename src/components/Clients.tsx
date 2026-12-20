import { Box, Container, Typography } from '@mui/material'
import { clients } from '../data'
import { pitch } from '../theme'

export default function Clients() {
  return (
    <Box component="section" id="clientes" sx={{ bgcolor: pitch.night, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 5 }}>
          Nuestros clientes
        </Typography>
        <Box
          component="ul"
          sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 4, rowGap: 1 }}
        >
          {clients.map((name, i) => (
            <Box
              component="li"
              key={name}
              sx={{
                fontFamily: '"Big Shoulders Display Variable", sans-serif',
                fontWeight: 700,
                fontSize: { xs: '2rem', md: '3.2rem' },
                textTransform: 'uppercase',
                color: i % 2 === 0 ? pitch.chalk : pitch.yellowCard,
              }}
            >
              {name}
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
