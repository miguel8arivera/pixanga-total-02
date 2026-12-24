import { useEffect, useRef, useState } from 'react'
import { keyframes } from '@mui/material/styles'
import { Box, Button, Card, CardContent, CardMedia, Chip, Rating, Stack, Typography } from '@mui/material'
import type { FieldType, FootballField } from '../types'
import { pitch } from '../theme'

interface FieldCardProps {
  field: FootballField
  onReserve: (type: FieldType) => void
}

const riseIn = keyframes`
  0% { opacity: 0; transform: translateY(90px) scale(0.85); }
  60% { opacity: 1; transform: translateY(-10px) scale(1.02); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`
const kenBurns = keyframes`
  0% { transform: scale(1) translate(0, 0); }
  100% { transform: scale(1.18) translate(-2%, -2%); }
`
const shine = keyframes`
  0%, 55% { transform: translateX(-130%) skewX(-20deg); }
  100% { transform: translateX(260%) skewX(-20deg); }
`
const twinkle = keyframes`
  0%, 100% { transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 4px rgba(255,214,10,0.7)); }
  50% { transform: scale(1.25) rotate(12deg); filter: drop-shadow(0 0 12px rgba(255,214,10,1)); }
`

// Mown-grass stripes behind the card content.
const stripes = `repeating-linear-gradient(90deg, ${pitch.stripeDark} 0 32px, ${pitch.stripeLight} 32px 64px)`

export default function FieldCard({ field, onReserve }: FieldCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Card
      ref={ref}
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
        opacity: 0,
        animation: visible ? `${riseIn} 1100ms cubic-bezier(0.22, 1, 0.36, 1) both` : 'none',
        transition: 'transform 300ms ease, box-shadow 300ms ease',
        '& .field-zoom': { height: '100%', width: '100%', transition: 'transform 600ms ease' },
        '& .field-photo': { animation: `${kenBurns} 9s ease-in-out infinite alternate`, },
        '& .field-shine': { animation: `${shine} 5s ease-in-out infinite` },
        '&:hover, &:focus-within': {
          transform: 'scale(1.04)',
          boxShadow: '0 20px 40px rgba(11, 36, 21, 0.4)',
          zIndex: 1,
        },
        '&:hover .field-zoom, &:focus-within .field-zoom': { transform: 'scale(1.25)' },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          animation: 'none',
          opacity: 1,
          '& .field-shine': { animation: 'none' },
          '& .MuiRating-iconFilled': { animation: 'none' },
          '& .field-zoom': { transition: 'none' },
          '& .field-photo': { animation: 'none' },
          '&:hover, &:focus-within': { transform: 'none' },
          '&:hover .field-zoom, &:focus-within .field-zoom': { transform: 'none' },
        },
      }}
    >
      <Box sx={{ overflow: 'hidden', height: { xs: 240, md: 320 }, flexShrink: 0, position: 'relative' }}>
        <Box className="field-zoom">
        <CardMedia
          className="field-photo"
          component="img"
          sx={{ height: '100%', width: '100%', objectFit: 'cover' }}
          image={field.image}
          alt={field.name}
        />
        </Box>
        <Box
          className="field-shine"
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            width: '40%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
            pointerEvents: 'none',
          }}
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Box>
            <Typography variant="h6" component="h3" sx={{ textTransform: 'uppercase', fontSize: '1.05rem', lineHeight: 1.2 }}>
              {field.name}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: pitch.yellowCard, fontSize: '0.8rem' }}>
              {field.title} · {field.players}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: pitch.yellowCard,
              color: pitch.night,
              fontWeight: 800,
              px: 1,
              borderRadius: 0.5,
              fontSize: '0.85rem',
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
          size="large"
          sx={{
            my: 1.5,
            fontSize: '1.7rem',
            color: pitch.yellowCard,
            '& .MuiRating-iconEmpty': { color: 'rgba(242,245,236,0.4)' },
            '& .MuiRating-iconFilled': { animation: `${twinkle} 2.4s ease-in-out infinite` },
            '& .MuiRating-decimal:nth-of-type(2) .MuiRating-iconFilled': { animationDelay: '0.3s' },
            '& .MuiRating-decimal:nth-of-type(3) .MuiRating-iconFilled': { animationDelay: '0.6s' },
            '& .MuiRating-decimal:nth-of-type(4) .MuiRating-iconFilled': { animationDelay: '0.9s' },
            '& .MuiRating-decimal:nth-of-type(5) .MuiRating-iconFilled': { animationDelay: '1.2s' },
          }}
        />
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 1, mb: 3 }}>
          {field.recommendations.map((tip) => (
            <Chip key={tip} label={tip} size="small" sx={{ bgcolor: pitch.night, color: pitch.chalk, fontWeight: 600, fontSize: '0.7rem', height: 22 }} />
          ))}
        </Stack>
        <Button
          href="#reserva"
          onClick={() => onReserve(field.id)}
          variant="contained"
          color="secondary"
          sx={{ mt: 'auto' }}
        >
          Reservar
        </Button>
      </CardContent>
    </Card>
  )
}
