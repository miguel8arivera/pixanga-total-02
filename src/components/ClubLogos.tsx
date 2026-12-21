import { Box } from '@mui/material'
import { keyframes } from '@mui/material/styles'

// Logos inventados para los clubes de ejemplo. Cada uno tiene una animación pequeña
// que corre sola y se acelera al pasar el cursor por la tarjeta.

const swing = keyframes`
  0%, 100% { transform: rotate(-14deg); }
  50% { transform: rotate(14deg); }
`
const slide = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-16px); }
`
const spin = keyframes`
  to { transform: rotate(360deg); }
`
const rise = keyframes`
  0%, 100% { transform: translateY(5px); }
  50% { transform: translateY(0); }
`
const sway = keyframes`
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
`
const wave = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-24px); }
`

const C = {
  ink: '#0B2415',
  chalk: '#F2F5EC',
  yellow: '#F4C430',
  green: '#1B5E30',
  lime: '#8BD17C',
  red: '#E0483B',
  sky: '#3FA7D6',
  navy: '#12355B',
  orange: '#F28C28',
}

// Escudo común (hexágono con borde) para unificar la familia de logos.
const shield = 'M32 3 57 12v20c0 14-10 24-25 29C17 56 7 46 7 32V12z'

function Norte() {
  return (
    <>
      <path d={shield} fill={C.navy} stroke={C.chalk} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="31" r="16" fill="none" stroke={C.chalk} strokeWidth="2" opacity="0.6" />
      <g className="anim" style={{ transformOrigin: '32px 31px', animation: `${swing} 3.2s ease-in-out infinite` }}>
        <path d="M32 14 38 31H26z" fill={C.yellow} />
        <path d="M32 48 26 31h12z" fill={C.chalk} opacity="0.7" />
      </g>
      <circle cx="32" cy="31" r="2.6" fill={C.ink} />
    </>
  )
}

function Racing() {
  return (
    <>
      <clipPath id="racing-clip">
        <path d={shield} />
      </clipPath>
      <path d={shield} fill={C.red} />
      <g clipPath="url(#racing-clip)">
        <g className="anim" style={{ animation: `${slide} 1.4s linear infinite` }}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M${i * 16 - 6} 8 l8 0 l-12 48 l-8 0z`} fill={i % 2 ? C.chalk : C.ink} opacity={i % 2 ? 0.95 : 0.9} />
          ))}
        </g>
      </g>
      <path d={shield} fill="none" stroke={C.chalk} strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 40l8-18h6l-4 8h10l-2 4h-10l-2 6z" fill={C.yellow} stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round" />
    </>
  )
}

function Aurora() {
  return (
    <>
      <clipPath id="aurora-clip">
        <path d={shield} />
      </clipPath>
      <path d={shield} fill="#2A1B4D" />
      <g clipPath="url(#aurora-clip)">
        <rect x="0" y="30" width="64" height="34" fill={C.orange} opacity="0.35" />
        <g className="anim" style={{ transformOrigin: '32px 38px', animation: `${spin} 14s linear infinite` }}>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="31" y="12" width="2" height="9" rx="1" fill={C.yellow} transform={`rotate(${i * 30} 32 38)`} />
          ))}
        </g>
        <g className="anim" style={{ animation: `${rise} 3s ease-in-out infinite` }}>
          <circle cx="32" cy="38" r="10" fill={C.yellow} />
        </g>
        <rect x="0" y="38" width="64" height="26" fill={C.ink} />
        <path d="M0 44h64" stroke={C.orange} strokeWidth="2" />
      </g>
      <path d={shield} fill="none" stroke={C.chalk} strokeWidth="3" strokeLinejoin="round" />
    </>
  )
}

function Pinos() {
  return (
    <>
      <path d={shield} fill={C.green} stroke={C.chalk} strokeWidth="3" strokeLinejoin="round" />
      <g className="anim" style={{ transformOrigin: '32px 50px', animation: `${sway} 3.6s ease-in-out infinite` }}>
        <path d="M32 11 41 24h-5l8 11h-6l9 12H15l9-12h-6l8-11h-5z" fill={C.lime} stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="29.5" y="47" width="5" height="7" fill={C.yellow} />
      </g>
    </>
  )
}

function Costera() {
  return (
    <>
      <clipPath id="costera-clip">
        <path d={shield} />
      </clipPath>
      <path d={shield} fill={C.sky} />
      <g clipPath="url(#costera-clip)">
        <circle cx="44" cy="19" r="6" fill={C.yellow} />
        {[0, 1].map((row) => (
          <g key={row} className="anim" style={{ animation: `${wave} ${2.4 + row * 0.8}s linear infinite` }}>
            <path
              d={`M-24 ${34 + row * 9} q6 -7 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V70 H-24z`}
              fill={row ? C.navy : C.chalk}
              opacity={row ? 1 : 0.85}
            />
          </g>
        ))}
      </g>
      <path d={shield} fill="none" stroke={C.chalk} strokeWidth="3" strokeLinejoin="round" />
    </>
  )
}

const logos = [Norte, Racing, Aurora, Pinos, Costera]

export default function ClubLogo({ index, size = 96 }: { index: number; size?: number }) {
  const Logo = logos[index % logos.length]
  return (
    <Box
      component="svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      sx={{
        display: 'block',
        overflow: 'visible',
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
        '@media (prefers-reduced-motion: reduce)': { '& .anim': { animation: 'none !important' } },
      }}
    >
      <Logo />
    </Box>
  )
}
