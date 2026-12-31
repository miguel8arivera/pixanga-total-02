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
import type { FieldType, ReservationData } from './types'
import { reservationMessage, whatsAppUrl } from './whatsapp'

// Opens WhatsApp with the reservation already written; the customer still has to press send there.
function handleReservation(data: ReservationData) {
  const url = whatsAppUrl(reservationMessage(data))
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  // If the browser blocked the new tab, continue in this one.
  else window.location.href = url
}

export default function App() {
  const [fieldType, setFieldType] = useState<FieldType | ''>('')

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
        <Fields onSelectType={setFieldType} />
        <About />
        <Clients />
        <FieldsMap />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </>
  )
}
