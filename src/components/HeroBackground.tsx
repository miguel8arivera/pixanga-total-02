import { Box } from '@mui/material'
import { keyframes } from '@mui/material/styles'
import { pitch } from '../theme'

// Plays the aerial field photos as a looping "drone footage" clip: each shot has its
// own camera move and dissolves into the next one. It is CSS only (transform and
// opacity), so it stays on the compositor and needs no video file.
// Every move keeps enough zoom to hide the photo edges while it pans and rotates.
const shots = [
  {
    image: '/fields/futbol-8.png',
    from: 'scale(1.12) translate3d(-1.5%, 1.5%, 0) rotate(-0.6deg)',
    to: 'scale(1.26) translate3d(2%, -2%, 0) rotate(1deg)',
  },
  {
    image: '/fields/futbol-9.png',
    from: 'scale(1.16) translate3d(5%, 0, 0)',
    to: 'scale(1.16) translate3d(-5%, -1%, 0)',
  },
  {
    image: '/fields/futbol-11.png',
    from: 'scale(1.28) translate3d(-3%, 2%, 0) rotate(1deg)',
    to: 'scale(1.12) translate3d(1%, -1%, 0) rotate(-0.5deg)',
  },
]

const SHOT_SECONDS = 6
const FADE_SECONDS = 1.2
const LOOP_SECONDS = shots.length * SHOT_SECONDS

const at = (seconds: number) => `${((seconds / LOOP_SECONDS) * 100).toFixed(3)}%`

// Shots are stacked in order. A shot stays opaque until the next one has fully covered
// it, so the dissolve never dips to the background colour.
const COVERED = SHOT_SECONDS + FADE_SECONDS
const GONE = COVERED + FADE_SECONDS

const dissolve = keyframes`
  0% { opacity: 0; }
  ${at(FADE_SECONDS)}, ${at(COVERED)} { opacity: 1; }
  ${at(GONE)}, 100% { opacity: 0; }
`

const cameraMoves = shots.map(
  ({ from, to }) => keyframes`
    0% { transform: ${from}; }
    ${at(GONE)}, 100% { transform: ${to}; }
  `,
)

export default function HeroBackground() {
  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, overflow: 'hidden', bgcolor: pitch.night }}>
      {shots.map(({ image, from }, i) => {
        // The first shot is the base layer: always opaque, and the still shown for reduced motion.
        const isBase = i === 0
        const timing = `${LOOP_SECONDS}s linear ${i * SHOT_SECONDS}s infinite`
        const camera = `${cameraMoves[i]} ${timing}`

        return (
          <Box
            key={image}
            component="img"
            src={image}
            alt=""
            fetchPriority={isBase ? 'high' : 'low'}
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: isBase ? 1 : 0,
              transform: from,
              animation: isBase ? camera : `${dissolve} ${timing}, ${camera}`,
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          />
        )
      })}
    </Box>
  )
}
