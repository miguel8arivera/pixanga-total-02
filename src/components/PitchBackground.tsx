import { motion, useReducedMotion } from 'motion/react'
import { pitch } from '../theme'

// Top-down football pitch drawn in SVG (105 x 68 m, 10 units per metre).
// Stripes mown in alternating tones, chalk lines draw themselves in, and a ball
// loops through a passing move between the home players.

const VIEW_W = 1050
const VIEW_H = 680
const STRIPES = 14

const home = [
  { x: 250, y: 340 },
  { x: 420, y: 200 },
  { x: 600, y: 340 },
  { x: 420, y: 480 },
  { x: 780, y: 430 },
  { x: 780, y: 250 },
]

const away = [
  { x: 330, y: 260 },
  { x: 330, y: 420 },
  { x: 520, y: 340 },
  { x: 700, y: 180 },
  { x: 700, y: 500 },
]

const lines = [
  `M25 25H1025V655H25Z`, // touchlines and goal lines
  `M525 25V655`, // halfway line
  `M25 168H190V512H25`, // left penalty area
  `M1025 168H860V512H1025`, // right penalty area
  `M25 245H80V435H25`, // left goal area
  `M1025 245H970V435H1025`, // right goal area
]

const lineStyle = {
  fill: 'none',
  stroke: pitch.chalk,
  strokeOpacity: 0.6,
  strokeWidth: 3,
}

export default function PitchBackground() {
  const still = useReducedMotion()

  return (
    <motion.svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      initial={{ scale: 1 }}
      animate={still ? undefined : { scale: [1, 1.07, 1] }}
      transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
    >
      {Array.from({ length: STRIPES }, (_, i) => (
        <rect
          key={i}
          x={(VIEW_W / STRIPES) * i}
          y={0}
          width={VIEW_W / STRIPES + 1}
          height={VIEW_H}
          fill={i % 2 === 0 ? pitch.stripeDark : pitch.stripeLight}
        />
      ))}

      {lines.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          {...lineStyle}
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.3 + i * 0.25, ease: 'easeInOut' }}
        />
      ))}
      <circle cx={525} cy={340} r={91.5} {...lineStyle} />
      <circle cx={525} cy={340} r={5} fill={pitch.chalk} fillOpacity={0.6} />
      <circle cx={135} cy={340} r={4} fill={pitch.chalk} fillOpacity={0.6} />
      <circle cx={915} cy={340} r={4} fill={pitch.chalk} fillOpacity={0.6} />

      {away.map((p, i) => (
        <motion.circle
          key={`away-${i}`}
          r={11}
          fill={pitch.yellowCard}
          initial={{ cx: p.x, cy: p.y }}
          animate={
            still
              ? undefined
              : { cx: [p.x, p.x + 18, p.x - 14, p.x], cy: [p.y, p.y - 16, p.y + 14, p.y] }
          }
          transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {home.map((p, i) => (
        <motion.circle
          key={`home-${i}`}
          r={11}
          fill={pitch.chalk}
          initial={{ cx: p.x, cy: p.y }}
          animate={
            still
              ? undefined
              : { cx: [p.x, p.x + 8, p.x - 6, p.x], cy: [p.y, p.y - 7, p.y + 6, p.y] }
          }
          transition={{ duration: 6 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <motion.circle
        r={7}
        fill="#fff"
        stroke={pitch.night}
        strokeWidth={2}
        initial={{ cx: home[0].x, cy: home[0].y }}
        animate={
          still
            ? undefined
            : {
                cx: [...home.slice(0, 4).map((p) => p.x), home[4].x, home[5].x, home[0].x],
                cy: [...home.slice(0, 4).map((p) => p.y), home[4].y, home[5].y, home[0].y],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}
