import { Box, Container, Typography } from '@mui/material'
import { pitch } from '../theme'

export default function SiteFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: pitch.night, color: 'rgba(242,245,236,0.75)', py: 4 }}>
      <Container
        maxWidth="lg"
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Typography
          sx={{
            fontFamily: '"Big Shoulders Display Variable", sans-serif',
            fontWeight: 800,
            fontSize: '1.4rem',
            color: pitch.chalk,
            letterSpacing: '0.04em',
          }}
        >
          PIXANGA
        </Typography>
        <Typography variant="body2">© {new Date().getFullYear()} Pixanga · Alquiler de canchas de fútbol en Tacna</Typography>
      </Container>
    </Box>
  )
}
