import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import ResourceView from '../components/ResourceView'
import { useResource, type Resource } from '../useResource'
import { decideBooking, listBookings, type Booking, type BookingStatus } from './api'
import { Card, CardList, Contact, Decision, StatusFilter } from './controls'

const statuses: Record<BookingStatus, string> = { pending: 'Pendientes', confirmed: 'Confirmadas', cancelled: 'Canceladas' }

const dayFormat = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
// The date has no time zone: read and format it as UTC so the day never shifts.
const day = (date: string) => dayFormat.format(new Date(`${date}T00:00:00Z`))

export default function BookingsPanel() {
  const [status, setStatus] = useState<BookingStatus>('pending')
  const bookings = useResource(listBookings)
  const reload = () => bookings.status === 'ready' && bookings.reload()
  const shown: Resource<Booking[]> =
    bookings.status === 'ready' ? { ...bookings, data: bookings.data.filter((b) => b.status === status) } : bookings

  return (
    <>
      <StatusFilter value={status} options={statuses} onChange={setStatus} />
      <ResourceView
        resource={shown}
        loadingText="Cargando reservas…"
        errorText="No pudimos cargar las reservas."
        emptyText="No hay reservas en este estado."
      >
        {(items) => (
          <CardList>
            {items.map((booking) => {
              const when = `${day(booking.date)}, ${booking.time}`
              return (
                <Card key={booking.id}>
                  <Typography variant="h3" sx={{ fontSize: '1.6rem', overflowWrap: 'anywhere' }}>
                    {booking.fieldName}
                  </Typography>
                  <Typography sx={{ fontWeight: 700 }}>{when}</Typography>
                  <Contact name={booking.fullName} phone={booking.phone} email={booking.email} />
                  {booking.notes && <Typography sx={{ overflowWrap: 'anywhere' }}>{booking.notes}</Typography>}
                  {status !== 'cancelled' && (
                    <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
                      {status === 'pending' && (
                        <Decision
                          label="Confirmar"
                          title="¿Confirmar esta reserva?"
                          detail={`${booking.fieldName}, ${when}. El horario quedará ocupado. El sitio no avisa al jugador: escríbele tú.`}
                          done="Reserva confirmada"
                          run={() => decideBooking(booking.id, 'confirmed')}
                          onSettled={reload}
                        />
                      )}
                      <Decision
                        destructive
                        label="Cancelar reserva"
                        title="¿Cancelar esta reserva?"
                        detail={`${booking.fieldName}, ${when}. No se puede deshacer. El sitio no avisa al jugador: escríbele tú.`}
                        done="Reserva cancelada"
                        run={() => decideBooking(booking.id, 'cancelled')}
                        onSettled={reload}
                      />
                    </Box>
                  )}
                </Card>
              )
            })}
          </CardList>
        )}
      </ResourceView>
    </>
  )
}
