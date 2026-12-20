import { useState } from 'react'
import { Alert, Box, Container, Typography } from '@mui/material'
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps'
import { fields } from '../data'
import { fieldLocations, TACNA_CENTER, type FieldLocation } from '../locations'
import { pitch } from '../theme'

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

function FieldMarker({ location }: { location: FieldLocation }) {
  const [markerRef, marker] = useAdvancedMarkerRef()
  const [open, setOpen] = useState(false)
  const size = fields.find((f) => f.id === location.fieldType)

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={location.position}
        title={location.name}
        onClick={() => setOpen((v) => !v)}
      >
        <Pin background={pitch.yellowCard} borderColor={pitch.night} glyphColor={pitch.night} />
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onClose={() => setOpen(false)} headerContent={<strong>{location.name}</strong>}>
          <Box sx={{ color: pitch.night, fontFamily: 'inherit' }}>
            {size ? `${size.title} · ${size.players}` : null}
          </Box>
        </InfoWindow>
      )}
    </>
  )
}

function GoogleMap() {
  return (
    <APIProvider apiKey={API_KEY!} language="es" region="PE">
      <Map
        defaultCenter={TACNA_CENTER}
        defaultZoom={14}
        mapId={MAP_ID}
        gestureHandling="cooperative"
        style={{ width: '100%', height: '100%' }}
      >
        {fieldLocations.map((location) => (
          <FieldMarker key={location.id} location={location} />
        ))}
      </Map>
    </APIProvider>
  )
}

// Keyless fallback: Google's public embed of Tacna. It cannot show our markers,
// but keeps the section usable until an API key is configured.
function EmbedMap() {
  return (
    <Box
      component="iframe"
      title="Mapa de Tacna"
      src="https://maps.google.com/maps?q=Tacna,Peru&z=14&hl=es&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      sx={{ border: 0, width: '100%', height: '100%', display: 'block' }}
    />
  )
}

export default function FieldsMap() {
  return (
    <Box component="section" id="pixangas-cerca" sx={{ bgcolor: pitch.touchline, color: pitch.chalk, py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: { xs: '3rem', md: '4.6rem' }, textTransform: 'uppercase', mb: 1 }}>
          Pixangas cerca de ti
        </Typography>
        <Typography sx={{ mb: 4, maxWidth: 560, color: 'rgba(242,245,236,0.85)' }}>
          Encuentra las canchas más cercanas en Tacna. Toca un punto para ver el tipo de cancha.
        </Typography>

        {!API_KEY && import.meta.env.DEV && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Falta <code>VITE_GOOGLE_MAPS_API_KEY</code> en <code>.env.local</code>: se muestra el mapa básico sin
            puntos.
          </Alert>
        )}

        <Box sx={mapFrame}>{API_KEY ? <GoogleMap /> : <EmbedMap />}</Box>
      </Container>
    </Box>
  )
}
