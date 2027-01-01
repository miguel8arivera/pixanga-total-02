import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { motion, useReducedMotion } from 'motion/react'
import HeroBackground from './HeroBackground'
import CityToggle from './CityToggle'
import { fieldTypesIn } from '../data'
import type { City, FieldType } from '../types'
import { pitch } from '../theme'
import { heartbeatSx } from '../animations'

interface HeroProps {
  city: City
  onCityChange: (city: City) => void
  onSelectType: (type: FieldType) => void
}

const display = '"Big Shoulders Display Variable", sans-serif'

export default function Hero({ city, onCityChange, onSelectType }: HeroProps) {
  const still = useReducedMotion()

  return (
    <Box
      component="section"
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: { xs: '100svh', md: '92svh' },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        bgcolor: pitch.night,
        color: pitch.chalk,
        textAlign: 'center',
        pb: { xs: 12, md: 22 },
      }}
    >
      <HeroBackground />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(11,36,21,0.6) 0%, rgba(11,36,21,0.3) 45%, rgba(11,36,21,0.85) 100%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', pt: 14 }}>
        <motion.div
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
        >
          <Typography
            component="p"
            sx={{ fontSize: { xs: '1.8rem', md: '3rem' }, fontWeight: 800, letterSpacing: '0.18em' }}
          >
            Alquiler de
          </Typography>
          <Typography
            variant="h1"
            sx={{
              display: 'inline-block',
              mt: 1,
              px: { xs: 2, md: 4 },
              py: { xs: 0.5, md: 1 },
              bgcolor: pitch.chalk,
              color: pitch.night,
              fontSize: { xs: '3rem', sm: '5.5rem', md: '8.5rem' },
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              borderRadius: '35px',
            }}
          >
            Canchas de fútbol
          </Typography>

          <Box sx={{ mt: 4 }}>
            <CityToggle city={city} onChange={onCityChange} />
          </Box>

          <Stack
            direction="row"
            component="ul"
            sx={{ justifyContent: 'center', gap: 2, listStyle: 'none', p: 0, mt: 3, flexWrap: 'wrap' }}
          >
            {fieldTypesIn(city).map((field) => (
              <li key={field.id}>
                <Chip
                  component="a"
                  href="#reserva"
                  clickable
                  label={field.title}
                  onClick={() => onSelectType(field.id)}
                  sx={{
                    bgcolor: pitch.chalk,
                    color: pitch.night,
                    fontFamily: display,
                    fontWeight: 700,
                    fontSize: '1.3rem',
                    textTransform: 'uppercase',
                    height: 44,
                    px: 1,
                    '&:hover': { bgcolor: pitch.yellowCard },
                  }}
                />
              </li>
            ))}
          </Stack>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mt: 5, justifyContent: 'center', alignItems: 'center' }}
          >
            <Button
              href="#reserva"
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ px: 4, py: 1.4, fontFamily: display, fontSize: '1.4rem', textTransform: 'uppercase', borderRadius: 8, ...heartbeatSx }}
            >
              ¡Reserva ahora!
            </Button>
            <Button
              href="#canchas"
              variant="outlined"
              size="large"
              startIcon={<VisibilityOutlinedIcon />}
              sx={{
                px: 4,
                py: 1.4,
                fontFamily: display,
                fontSize: '1.4rem',
                textTransform: 'uppercase',
                borderRadius: 8,
                color: pitch.chalk,
                borderColor: 'rgba(242,245,236,0.7)',
                '&:hover': { borderColor: pitch.chalk, bgcolor: 'rgba(242,245,236,0.1)' },
              }}
            >
              Ver canchas
            </Button>
          </Stack>
        </motion.div>
      </Container>
    </Box>
  )
}
