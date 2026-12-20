import { Box, Container, Grid, Typography } from '@mui/material'
import FieldCard from './FieldCard'
import FieldFeatures from './FieldFeatures'
import { fields } from '../data'
import type { FieldType } from '../types'
import { pitch } from '../theme'

interface FieldsProps {
  onSelectType: (type: FieldType) => void
}

export default function Fields({ onSelectType }: FieldsProps) {
  return (
    <Box component="section" id="canchas" sx={{ bgcolor: pitch.paper, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 1 }}>
          Nuestras canchas
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 5, maxWidth: 520 }}>
          Elige el tamaño que se ajusta a tu equipo.
        </Typography>
        <Grid container spacing={3}>
          {fields.map((field) => (
            <Grid key={field.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <FieldCard field={field} onReserve={onSelectType} />
            </Grid>
          ))}
        </Grid>
        <FieldFeatures />
      </Container>
    </Box>
  )
}
