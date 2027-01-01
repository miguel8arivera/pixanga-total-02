import { useEffect, useMemo, useState } from 'react'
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
import { cityInfo } from './data'
import type { BookingChoice, City } from './types'
import { useResource } from './useResource'

const NOTHING_CHOSEN: BookingChoice = { type: '', fieldId: '' }

export default function App() {
  const [choice, setChoice] = useState(NOTHING_CHOSEN)
  const [city, setCity] = useState<City>('tacna')
  const allFields = useResource(getFields)

  // The whole page shows one city, and only the field types offered there.
  const fields = useMemo(
    () =>
      allFields.status === 'ready'
        ? { ...allFields, data: allFields.data.filter((f) => f.city === city && cityInfo[city].types.includes(f.type)) }
        : allFields,
    [allFields, city],
  )

  const changeCity = (next: City) => {
    setCity(next)
    setChoice(NOTHING_CHOSEN)
  }

  // The browser looks for the #section before React has rendered it, so scroll once mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <SiteHeader />
      <main>
        <Hero city={city} onCityChange={changeCity} onSelectType={(type) => setChoice({ type, fieldId: '' })} />
        <ReservationForm
          city={city}
          onCityChange={changeCity}
          fields={fields}
          choice={choice}
          onChoiceChange={setChoice}
        />
        <Fields
          city={city}
          onCityChange={changeCity}
          fields={fields}
          onReserve={(field) => setChoice({ type: field.type, fieldId: field.id })}
        />
        <About />
        <Clients />
        <FieldsMap city={city} fields={fields} />
        <RegistrationForm />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <Toaster position="top-center" richColors />
    </>
  )
}
