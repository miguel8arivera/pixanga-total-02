import { Box, Container, Grid, Typography } from '@mui/material'
import CityToggle from './CityToggle'
import FieldCard from './FieldCard'
import FieldFeatures from './FieldFeatures'
import ResourceView from './ResourceView'
import type { Field } from '../api'
import { cityInfo } from '../data'
import type { City } from '../types'
import type { Resource } from '../useResource'
import { pitch } from '../theme'

interface FieldsProps {
  city: City
  onCityChange: (city: City) => void
  fields: Resource<Field[]>
  onReserve: (field: Field) => void
}

export default function Fields({ city, onCityChange, fields, onReserve }: FieldsProps) {
  return (
    <Box component="section" id="canchas" sx={{ bgcolor: pitch.paper, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 3 }}>
          Nuestras canchas
        </Typography>
        <Box sx={{ mb: 5 }}>
          <CityToggle city={city} onChange={onCityChange} />
        </Box>
        <ResourceView
          resource={fields}
          loadingText="Cargando canchas…"
          errorText="No pudimos cargar las canchas. Revisa tu conexión e inténtalo de nuevo."
          emptyText={`Todavía no hay canchas publicadas en ${cityInfo[city].name}. Muy pronto verás aquí las primeras.`}
        >
          {(items) => (
            <Grid container spacing={3}>
              {items.map((field, i) => (
                <Grid
                  key={field.id}
                  size={{ xs: 12, sm: 6, md: 4 }}
                  sx={{ '& > .MuiCard-root': { animationDelay: `${(i % 3) * 150}ms` } }}
                >
                  <FieldCard field={field} onReserve={onReserve} />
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
