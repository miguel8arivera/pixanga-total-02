import { useEffect, useState } from 'react'
import About from './components/About'
import Clients from './components/Clients'
import Fields from './components/Fields'
import FieldsMap from './components/FieldsMap'
import Hero from './components/Hero'
import ReservationForm from './components/ReservationForm'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import WhatsAppButton from './components/WhatsAppButton'
import { Toaster } from 'sonner'
import { getFields } from './api'
import type { FieldType, ReservationData } from './types'
import { useResource } from './useResource'

// Reservations are not sent anywhere yet: connect this to the backend, email or WhatsApp flow.
function handleReservation(data: ReservationData) {
  console.info('Reservation request', data)
}

export default function App() {
  const [fieldType, setFieldType] = useState<FieldType | ''>('')
  const fields = useResource(getFields)

  // The browser looks for the #section before React has rendered it, so scroll once mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <SiteHeader />
      <main>
        <Hero onSelectType={setFieldType} />
        <ReservationForm fieldType={fieldType} onFieldTypeChange={setFieldType} onSubmit={handleReservation} />
        <Fields fields={fields} onSelectType={setFieldType} />
        <About />
        <Clients />
        <FieldsMap fields={fields} />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </>
  )
}
