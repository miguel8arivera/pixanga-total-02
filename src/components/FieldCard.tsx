import { Box, Button, Card, CardContent, CardMedia, Chip, Rating, Stack, Typography } from '@mui/material'
import type { FieldType, FootballField } from '../types'
import { pitch } from '../theme'

interface FieldCardProps {
  field: FootballField
  onReserve: (type: FieldType) => void
}

// Mown-grass stripes behind the card content.
const stripes = `repeating-linear-gradient(90deg, ${pitch.stripeDark} 0 32px, ${pitch.stripeLight} 32px 64px)`

export default function FieldCard({ field, onReserve }: FieldCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        color: pitch.chalk,
        background: stripes,
        border: `3px solid ${pitch.chalk}`,
        outline: `1px solid ${pitch.stripeDark}`,
        boxShadow: '0 10px 24px rgba(11, 36, 21, 0.25)',
        overflow: 'hidden',
        transition: 'transform 300ms ease, box-shadow 300ms ease',
        '& .field-photo': { transition: 'transform 500ms ease' },
        '&:hover, &:focus-within': {
          transform: 'scale(1.04)',
          boxShadow: '0 20px 40px rgba(11, 36, 21, 0.4)',
          zIndex: 1,
        },
        '&:hover .field-photo, &:focus-within .field-photo': { transform: 'scale(1.12)' },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '& .field-photo': { transition: 'none' },
          '&:hover, &:focus-within': { transform: 'none' },
          '&:hover .field-photo, &:focus-within .field-photo': { transform: 'none' },
        },
      }}
    >
      <Box sx={{ overflow: 'hidden', height: 190, flexShrink: 0 }}>
        <CardMedia
          className="field-photo"
          component="img"
          height="190"
          image={field.image}
          alt={`Cancha de ${field.title}`}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Box>
            <Typography variant="h6" component="h3" sx={{ textTransform: 'uppercase' }}>
              {field.title}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: pitch.yellowCard }}>
              {field.players}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: pitch.yellowCard,
              color: pitch.night,
              fontWeight: 800,
              px: 1,
              borderRadius: 0.5,
              fontSize: '0.95rem',
              flexShrink: 0,
            }}
            aria-label={`Valoración ${field.rating} de 5`}
          >
            {field.rating.toFixed(1)}
          </Box>
        </Stack>
        <Rating
          value={field.rating}
          precision={0.5}
          readOnly
          sx={{ my: 1, color: pitch.yellowCard, '& .MuiRating-iconEmpty': { color: 'rgba(242,245,236,0.45)' } }}
        />
        <Typography variant="body2" sx={{ color: 'rgba(242,245,236,0.92)' }}>
          {field.description}
        </Typography>
        <Typography variant="overline" sx={{ display: 'block', mt: 2, mb: 0.5, letterSpacing: '0.12em' }}>
          Recomendaciones
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {field.recommendations.map((tip) => (
            <Chip key={tip} label={tip} size="small" sx={{ bgcolor: pitch.night, color: pitch.chalk, fontWeight: 600 }} />
          ))}
        </Stack>
        <Button
          href="#reserva"
          onClick={() => onReserve(field.id)}
          variant="contained"
          color="secondary"
          sx={{ mt: 'auto' }}
        >
          Reservar {field.title}
        </Button>
      </CardContent>
    </Card>
  )
}
