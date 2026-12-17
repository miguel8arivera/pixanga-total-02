import { useState } from 'react'
import About from './components/About'
import Clients from './components/Clients'
import Fields from './components/Fields'
import Hero from './components/Hero'
import ReservationForm from './components/ReservationForm'
import SiteHeader from './components/SiteHeader'
import WhatsAppButton from './components/WhatsAppButton'
import type { FieldType, ReservationData } from './types'

// Reservations are not sent anywhere yet: connect this to the backend, email or WhatsApp flow.
function handleReservation(data: ReservationData) {
  console.info('Reservation request', data)
}

export default function App() {
  const [fieldType, setFieldType] = useState<FieldType | ''>('')

  return (
    <>
      <SiteHeader />
      <main>
        <Hero onSelectType={setFieldType} />
        <ReservationForm fieldType={fieldType} onFieldTypeChange={setFieldType} onSubmit={handleReservation} />
        <Fields onSelectType={setFieldType} />
        <About />
        <Clients />
      </main>
      <WhatsAppButton />
    </>
  )
}
