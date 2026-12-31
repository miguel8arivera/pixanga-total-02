import { Box, Fab, Typography } from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'

// Business number with country code, digits only (e.g. "51999999999"). Set it in .env.local or in the build server.
// The button stays hidden while it is missing.
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined
const WHATSAPP_MESSAGE = '¡Hola! Quiero información sobre las canchas.'
const WHATSAPP_GREEN = '#25D366'

export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null

  return (
    <Box
      sx={{
        position: 'fixed',
        right: { xs: 16, md: 24 },
        bottom: { xs: 16, md: 24 },
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
      }}
    >
      <Typography
        aria-hidden="true"
        sx={{
          display: { xs: 'none', sm: 'block' },
          bgcolor: '#fff',
          color: '#0B2415',
          px: 2,
          py: 1,
          borderRadius: 1,
          boxShadow: 2,
          fontFamily: '"Big Shoulders Display Variable", sans-serif',
          fontWeight: 700,
          fontSize: '1.2rem',
          textTransform: 'uppercase',
        }}
      >
        Escríbenos
      </Typography>
      <Fab
        component="a"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        sx={{ bgcolor: WHATSAPP_GREEN, color: '#fff', width: 60, height: 60, '&:hover': { bgcolor: '#1EBE5A' } }}
      >
        <WhatsAppIcon sx={{ fontSize: 36 }} />
      </Fab>
    </Box>
  )
}
