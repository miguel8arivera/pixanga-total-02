import { pitch } from '../theme'

type LogoMarkProps = { size?: number }

// Escudo con balón amarillo sobre cancha: marca de Pichanga Total.
export function LogoMark({ size = 44 }: LogoMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path
        d="M32 3 56 11v20c0 14-10 24-24 30C18 55 8 45 8 31V11z"
        fill={pitch.stripeDark}
        stroke={pitch.chalk}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M32 3 56 11v20c0 1.6-.1 3-.4 4.5L32 28z" fill={pitch.stripeLight} opacity="0.55" />
      <path d="M13 40h38" stroke={pitch.chalk} strokeWidth="2" opacity="0.5" />
      <circle cx="32" cy="29" r="13" fill={pitch.yellowCard} stroke={pitch.night} strokeWidth="2.5" />
      <path
        d="M32 21.5l6.4 4.6-2.4 7.5h-8l-2.4-7.5z"
        fill={pitch.night}
      />
      <path
        d="M32 21.5V16M38.4 26.1l5-1.8M36 33.6l3.2 4.4M28 33.6l-3.2 4.4M25.6 26.1l-5-1.8"
        stroke={pitch.night}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
