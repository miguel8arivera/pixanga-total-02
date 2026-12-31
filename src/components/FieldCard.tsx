import { useEffect, useRef, useState } from 'react'
import { keyframes } from '@mui/material/styles'
import { Box, Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import type { Field } from '../api'
import { fieldTypeInfo } from '../data'
import type { FieldType } from '../types'
import { pitch } from '../theme'

interface FieldCardProps {
  field: Field
  onReserve: (type: FieldType) => void
}

const riseIn = keyframes`
  0% { opacity: 0; transform: translateY(90px) scale(0.85); }
  60% { opacity: 1; transform: translateY(-10px) scale(1.02); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`
const shine = keyframes`
  0%, 55% { transform: translateX(-130%) skewX(-20deg); }
  100% { transform: translateX(260%) skewX(-20deg); }
`

// Mown-grass stripes behind the card content.
const stripes = `repeating-linear-gradient(90deg, ${pitch.stripeDark} 0 32px, ${pitch.stripeLight} 32px 64px)`

export default function FieldCard({ field, onReserve }: FieldCardProps) {
  const type = fieldTypeInfo[field.type]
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
        // The photo rests zoomed in and pulls back on hover.
        '& .field-zoom': { height: '100%', width: '100%', transform: 'scale(1.25)', transition: 'transform 600ms ease' },
        '& .field-shine': { animation: `${shine} 5s ease-in-out infinite` },
        '&:hover, &:focus-within': {
          transform: 'scale(1.04)',
          boxShadow: '0 20px 40px rgba(11, 36, 21, 0.4)',
          zIndex: 1,
        },
        '&:hover .field-zoom, &:focus-within .field-zoom': { transform: 'scale(1)' },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          animation: 'none',
          opacity: 1,
          '& .field-shine': { animation: 'none' },
          '& .field-zoom': { transform: 'none', transition: 'none' },
          '&:hover, &:focus-within': { transform: 'none' },
          '&:hover .field-zoom, &:focus-within .field-zoom': { transform: 'none' },
        },
      }}
    >
      <Box sx={{ overflow: 'hidden', height: { xs: 240, md: 320 }, flexShrink: 0, position: 'relative' }}>
        <Box className="field-zoom">
        <CardMedia
          component="img"
          sx={{ height: '100%', width: '100%', objectFit: 'cover' }}
          image={type.image}
          alt={`Foto referencial de una cancha de ${type.title}`}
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
        <Typography variant="h6" component="h3" sx={{ textTransform: 'uppercase', fontSize: '1.4rem', lineHeight: 1.2 }}>
          {field.name}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 700, color: pitch.yellowCard }}>
          {type.title} · {type.players}
        </Typography>
        <Stack direction="row" sx={{ alignItems: 'flex-start', gap: 0.5, mt: 1.5 }}>
          <PlaceOutlinedIcon aria-hidden="true" sx={{ fontSize: '1.2rem', color: pitch.yellowCard }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {field.address}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2, mb: 3 }}>
          {type.recommendations.map((tip) => (
            <Chip key={tip} label={tip} size="small" sx={{ bgcolor: pitch.night, color: pitch.chalk, fontWeight: 600, fontSize: '0.9rem', height: 30 }} />
          ))}
        </Stack>
        <Button
          href="#reserva"
          onClick={() => onReserve(field.type)}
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
