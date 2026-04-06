import AcessoPortal from '../components/AcessoPortal'
import BookOnlineForm from '../components/BookOnlineForm'
import DiferenciaisComVideo from '../components/DiferenciaisComVideo'
import Hero from '../components/Hero'
import MeetOurProfessionals from '../components/MeetOurProfessionals'
import ReviewSession from '../components/ReviewSession'
import ServicesTabs from '../components/ServicesTabs'
import CookieConsent from '../components/CookieConsent'
import WhatsAppButton from '../components/WhatsAppButton'
import EntreEmContato from '../components/EntreEmContato'

export default function Page() {
  return (
    <>
      <Hero />
      <AcessoPortal />
      <MeetOurProfessionals />
      <DiferenciaisComVideo />
      <ServicesTabs />
      <BookOnlineForm />
      <ReviewSession />
      <EntreEmContato />
      <CookieConsent />
      <WhatsAppButton />
    </>
  )
}