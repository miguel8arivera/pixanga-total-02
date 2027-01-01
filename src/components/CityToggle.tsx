import { ToggleButton, ToggleButtonGroup } from '@mui/material'
import { cities } from '../data'
import { pitch } from '../theme'
import type { City } from '../types'

interface CityToggleProps {
  city: City
  onChange: (city: City) => void
}

export default function CityToggle({ city, onChange }: CityToggleProps) {
  return (
    <ToggleButtonGroup
      exclusive
      value={city}
      onChange={(_, next: City | null) => next && onChange(next)}
      aria-label="Ciudad"
      sx={{ bgcolor: pitch.night, borderRadius: 8 }}
    >
      {cities.map(({ id, name }) => (
        <ToggleButton
          key={id}
          value={id}
          sx={{
            px: 3,
            py: 0.75,
            borderRadius: 8,
            borderColor: pitch.chalk,
            color: pitch.chalk,
            fontWeight: 700,
            fontSize: '1.05rem',
            textTransform: 'none',
            '&:hover': { bgcolor: 'rgba(242,245,236,0.15)' },
            '&.Mui-selected, &.Mui-selected:hover': { bgcolor: pitch.yellowCard, color: pitch.night },
          }}
        >
          {name}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
