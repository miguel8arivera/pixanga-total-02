import { useMemo, useState } from 'react'
import { Box, Link, Typography } from '@mui/material'
import ResourceView from '../components/ResourceView'
import { cityInfo, fieldTypeInfo } from '../data'
import { useResource } from '../useResource'
import { listFields, moderateField, type FieldStatus } from './api'
import { Card, CardList, Contact, Decision, StatusFilter } from './controls'

const statuses: Record<FieldStatus, string> = { pending: 'Pendientes', approved: 'Aprobadas', rejected: 'Rechazadas' }

function FieldList({ status }: { status: FieldStatus }) {
  const fields = useResource(useMemo(() => listFields(status), [status]))
  const reload = () => fields.status === 'ready' && fields.reload()

  return (
    <ResourceView
      resource={fields}
      loadingText="Cargando canchas…"
      errorText="No pudimos cargar las canchas."
      emptyText="No hay canchas en este estado."
    >
      {(items) => (
        <CardList>
          {items.map((field) => (
            <Card key={field.id}>
              <Typography variant="h3" sx={{ fontSize: '1.6rem', overflowWrap: 'anywhere' }}>
                {field.name}
              </Typography>
              <Typography sx={{ fontWeight: 700 }}>{cityInfo[field.city].name} · {fieldTypeInfo[field.type].title}</Typography>
              <Typography sx={{ overflowWrap: 'anywhere' }}>
                {field.address}{' '}
                <Link
                  href={`https://www.google.com/maps/search/?api=1&query=${field.lat},${field.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver en el mapa
                </Link>
              </Typography>
              {field.owner && (
                <>
                  <Typography sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{field.owner.businessName}</Typography>
                  <Contact name={field.owner.contactName} phone={field.owner.phone} email={field.owner.email} />
                </>
              )}
              {status === 'pending' && (
                <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
                  <Decision
                    label="Aprobar"
                    title={`¿Aprobar ${field.name}?`}
                    detail="Se publicará en el sitio y empezará a recibir reservas. No se puede deshacer desde aquí."
                    done="Cancha aprobada"
                    run={() => moderateField(field.id, 'approved')}
                    onSettled={reload}
                  />
                  <Decision
                    destructive
                    label="Rechazar"
                    title={`¿Rechazar ${field.name}?`}
                    detail="No se publicará. No se puede deshacer: el dueño tendría que registrarla de nuevo."
                    done="Cancha rechazada"
                    run={() => moderateField(field.id, 'rejected')}
                    onSettled={reload}
                  />
                </Box>
              )}
            </Card>
          ))}
        </CardList>
      )}
    </ResourceView>
  )
}

export default function FieldsPanel() {
  const [status, setStatus] = useState<FieldStatus>('pending')
  return (
    <>
      <StatusFilter value={status} options={statuses} onChange={setStatus} />
      <FieldList key={status} status={status} />
    </>
  )
}
