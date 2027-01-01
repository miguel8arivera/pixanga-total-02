import { useState } from 'react'
import { Alert, Box, Container, Link, Typography } from '@mui/material'
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps'
import ResourceView from './ResourceView'
import type { Field } from '../api'
import { cityInfo, fieldTypeInfo } from '../data'
import { pitch } from '../theme'
import type { City } from '../types'
import type { Resource } from '../useResource'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
// "DEMO_MAP_ID" is Google's test map id; create your own in Cloud Console for production.
const MAP_ID = (import.meta.env.VITE_GOOGLE_MAPS_MAP_ID as string | undefined) || 'DEMO_MAP_ID'

const mapFrame = {
  width: '100%',
  height: { xs: 380, md: 520 },
  borderRadius: 4,
  overflow: 'hidden',
  border: `3px solid ${pitch.chalk}`,
  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
}

function FieldMarker({ field }: { field: Field }) {
  const [markerRef, marker] = useAdvancedMarkerRef()
  const [open, setOpen] = useState(false)
  const type = fieldTypeInfo[field.type]

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: field.lat, lng: field.lng }}
        title={field.name}
        onClick={() => setOpen((v) => !v)}
      >
        <Pin background={pitch.yellowCard} borderColor={pitch.night} glyphColor={pitch.night} />
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onClose={() => setOpen(false)} headerContent={<strong>{field.name}</strong>}>
          <Box sx={{ color: pitch.night, fontFamily: 'inherit' }}>
            {type.title} · {type.players}
            <br />
            {field.address}
          </Box>
        </InfoWindow>
      )}
    </>
  )
}

function GoogleMap({ city, fields }: { city: City; fields: Field[] }) {
  return (
    <APIProvider apiKey={API_KEY!} language="es" region="PE">
      <Map
        // A new map per city: the default center only applies when it is created.
        key={city}
        defaultCenter={cityInfo[city].center}
        defaultZoom={14}
        mapId={MAP_ID}
        gestureHandling="cooperative"
        style={{ width: '100%', height: '100%' }}
      >
        {fields.map((field) => (
          <FieldMarker key={field.id} field={field} />
        ))}
      </Map>
    </APIProvider>
  )
}

// Keyless fallback: Google's public embed of the city. It cannot show our markers,
// but keeps the section usable until an API key is configured.
function EmbedMap({ city }: { city: City }) {
  const { name } = cityInfo[city]
  return (
    <Box
      component="iframe"
      title={`Mapa de ${name}`}
      src={`https://maps.google.com/maps?q=${name},Peru&z=${city === 'lima' ? 12 : 14}&hl=es&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      sx={{ border: 0, width: '100%', height: '100%', display: 'block' }}
    />
  )
}

function FieldList({ fields }: { fields: Field[] }) {
  return (
    <Box
      component="ul"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' } }}
    >
      {fields.map((field) => (
        <Box component="li" key={field.id} sx={{ p: 2.5, borderRadius: 3, bgcolor: pitch.night, overflowWrap: 'anywhere' }}>
          <Typography variant="h3" sx={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>
            {field.name}
          </Typography>
          <Typography variant="body2" sx={{ color: pitch.yellowCard, fontWeight: 700, mb: 1 }}>
            {fieldTypeInfo[field.type].title}
          </Typography>
          <Typography variant="body2">{field.address}</Typography>
          <Link
            href={`https://www.google.com/maps/search/?api=1&query=${field.lat},${field.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Cómo llegar a ${field.name}`}
            sx={{ display: 'inline-block', mt: 1.5, color: pitch.yellowCard, fontWeight: 700 }}
          >
            Cómo llegar
          </Link>
        </Box>
      ))}
    </Box>
  )
}

export default function FieldsMap({ city, fields }: { city: City; fields: Resource<Field[]> }) {
  return (
    <Box component="section" id="pixangas-cerca" sx={{ bgcolor: pitch.touchline, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 1 }}>
          Pixangas cerca de ti
        </Typography>
        <Typography sx={{ mb: 4, maxWidth: 560, color: 'rgba(242,245,236,0.85)' }}>
          Encuentra las canchas más cercanas en {cityInfo[city].name}. Mira la dirección de cada una y cómo llegar.
        </Typography>

        {!API_KEY && import.meta.env.DEV && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Falta <code>VITE_GOOGLE_MAPS_API_KEY</code> en <code>.env.local</code>: se muestra el mapa básico sin
            puntos.
          </Alert>
        )}

        <Box sx={mapFrame}>{API_KEY ? <GoogleMap city={city} fields={fields.status === 'ready' ? fields.data : []} /> : <EmbedMap city={city} />}</Box>

        <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, textTransform: 'uppercase', mt: 6, mb: 3 }}>
          Canchas disponibles
        </Typography>
        <ResourceView
          resource={fields}
          loadingText="Cargando canchas…"
          errorText="No pudimos cargar las canchas. Revisa tu conexión e inténtalo de nuevo."
          emptyText={`Todavía no hay canchas publicadas en ${cityInfo[city].name}.`}
        >
          {(items) => <FieldList fields={items} />}
        </ResourceView>
      </Container>
    </Box>
  )
}
