import { useEffect, useState } from 'react'
import About from './components/About'
import Clients from './components/Clients'
import Fields from './components/Fields'
import FieldsMap from './components/FieldsMap'
import Hero from './components/Hero'
import RegistrationForm from './components/RegistrationForm'
import ReservationForm from './components/ReservationForm'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import WhatsAppButton from './components/WhatsAppButton'
import { Toaster } from 'sonner'
import { getFields } from './api'
import type { BookingChoice } from './types'
import { useResource } from './useResource'

const NOTHING_CHOSEN: BookingChoice = { type: '', fieldId: '' }

export default function App() {
  const [choice, setChoice] = useState(NOTHING_CHOSEN)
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
        <Hero onSelectType={(type) => setChoice({ type, fieldId: '' })} />
        <ReservationForm fields={fields} choice={choice} onChoiceChange={setChoice} />
        <Fields fields={fields} onReserve={(field) => setChoice({ type: field.type, fieldId: field.id })} />
        <About />
        <Clients />
        <FieldsMap fields={fields} />
        <RegistrationForm />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </>
  )
}
