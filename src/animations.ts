import { keyframes } from '@mui/material/styles'

// Subtle heartbeat: grows and shrinks a few percent once per second.
export const heartbeat = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`

export const heartbeatSx = {
  animation: `${heartbeat} 1s ease-in-out infinite`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  '&:hover': { animationPlayState: 'paused' },
}
