import { Box, Button, Typography } from '@mui/material'
import type { SvgIconComponent } from '@mui/icons-material'
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined'
import WeekendOutlinedIcon from '@mui/icons-material/WeekendOutlined'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import SportsSoccerOutlinedIcon from '@mui/icons-material/SportsSoccerOutlined'
import FingerprintIcon from '@mui/icons-material/Fingerprint'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import { pitch } from '../theme'
import { heartbeatSx } from '../animations'

interface Feature {
  icon: SvgIconComponent
  title: string
  text: string
}

// Sample copy: confirm every statement against the real service before publishing.
const features: Feature[] = [
  {
    icon: VerifiedUserOutlinedIcon,
    title: 'Calidad profesional',
    text: 'Canchas de césped sintético demarcadas para fútbol 8, fútbol 9 y fútbol 11, listas para partidos y torneos.',
  },
  {
    icon: WeekendOutlinedIcon,
    title: 'Comodidad total',
    text: 'Espacios pensados para que tu equipo llegue, juegue y se vaya sin complicaciones antes ni después del partido.',
  },
  {
    icon: StarBorderIcon,
    title: 'Mejor experiencia',
    text: 'Horarios claros y atención directa para que lo único que te preocupe sea jugar.',
  },
  {
    icon: SportsSoccerOutlinedIcon,
    title: 'Facilidad de reserva',
    text: 'Solicita tu cancha en minutos desde esta página y confirma tu horario con nuestro equipo.',
  },
  {
    icon: FingerprintIcon,
    title: 'Seguridad garantizada',
    text: 'Tu reserva queda registrada con tus datos de contacto, para que tu horario esté asegurado.',
  },
  {
    icon: DashboardOutlinedIcon,
    title: 'Servicios completos',
    text: 'Alquila por hora para partidos entre amigos, campeonatos de empresa y entrenamientos de clubes.',
  },
]

export default function FieldFeatures() {
  return (
    <Box sx={{ mt: { xs: 8, md: 12 }, textAlign: 'center' }}>
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gap: { xs: 5, md: 7 },
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
        }}
      >
        {features.map(({ icon: Icon, title, text }) => (
          <Box component="li" key={title} sx={{ px: { md: 2 } }}>
            <Icon
              aria-hidden="true"
              sx={{ fontSize: 76, p: 2, borderRadius: '50%', bgcolor: pitch.stripeDark, color: pitch.yellowCard }}
            />
            <Typography
              variant="h3"
              component="h3"
              sx={{ fontSize: '2rem', textTransform: 'uppercase', color: pitch.stripeDark, mt: 1, mb: 1.5 }}
            >
              {title}
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 340, mx: 'auto' }}>
              {text}
            </Typography>
          </Box>
        ))}
      </Box>

      <Button
        href="#reserva"
        variant="contained"
        color="secondary"
        size="large"
        sx={{
          mt: { xs: 6, md: 8 },
          px: 8,
          py: 1.5,
          fontFamily: '"Big Shoulders Display Variable", sans-serif',
          fontSize: '1.6rem',
          textTransform: 'uppercase',
          borderRadius: 8,
          ...heartbeatSx,
        }}
      >
        ¡Reserva ahora!
      </Button>
    </Box>
  )
}
