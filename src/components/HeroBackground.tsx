import { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import { useReducedMotion } from 'motion/react'
import PitchBackground from './PitchBackground'

// Drop the stadium footage in /public/hero/ and it takes over automatically:
//   /public/hero/old-trafford.mp4  (looping video, muted)
//   /public/hero/old-trafford.jpg  (still image, also used as the reduced-motion fallback)
// Until the files exist, the animated SVG pitch is shown.
const VIDEO_SRC = '/hero/old-trafford.mp4'
const IMAGE_SRC = '/hero/old-trafford.jpg'

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' } as const

export default function HeroBackground() {
  const reduceMotion = useReducedMotion()
  const [imageReady, setImageReady] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setImageReady(true)
    img.src = IMAGE_SRC
  }, [])

  const showVideo = videoReady && !reduceMotion

  return (
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0 }}>
      <PitchBackground />
      {imageReady && <Box component="img" src={IMAGE_SRC} alt="" sx={fill} />}
      {!reduceMotion && (
        <Box
          component="video"
          src={VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoReady(true)}
          sx={{ ...fill, opacity: showVideo ? 1 : 0, transition: 'opacity 600ms' }}
        />
      )}
    </Box>
  )
}
