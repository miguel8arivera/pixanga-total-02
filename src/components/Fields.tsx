import { Box, Container, Grid, Typography } from '@mui/material'
import FieldCard from './FieldCard'
import FieldFeatures from './FieldFeatures'
import ResourceView from './ResourceView'
import type { Field } from '../api'
import type { FieldType } from '../types'
import type { Resource } from '../useResource'
import { pitch } from '../theme'

interface FieldsProps {
  fields: Resource<Field[]>
  onSelectType: (type: FieldType) => void
}

export default function Fields({ fields, onSelectType }: FieldsProps) {
  return (
    <Box component="section" id="canchas" sx={{ bgcolor: pitch.paper, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 5 }}>
          Nuestras canchas
        </Typography>
        <ResourceView
          resource={fields}
          loadingText="Cargando canchas…"
          errorText="No pudimos cargar las canchas. Revisa tu conexión e inténtalo de nuevo."
          emptyText="Todavía no hay canchas publicadas. Muy pronto verás aquí las primeras."
        >
          {(items) => (
            <Grid container spacing={3}>
              {items.map((field, i) => (
                <Grid
                  key={field.id}
                  size={{ xs: 12, sm: 6, md: 4 }}
                  sx={{ '& > .MuiCard-root': { animationDelay: `${(i % 3) * 150}ms` } }}
                >
                  <FieldCard field={field} onReserve={onSelectType} />
                </Grid>
              ))}
            </Grid>
          )}
        </ResourceView>
        <FieldFeatures />
      </Container>
    </Box>
  )
}
