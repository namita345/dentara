import { useLayoutEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Footer, Header } from './Layout'
import { Home } from './Home'
import { About, Doctors, Stories, NotFound } from './ClinicPages'
import { TreatmentIndex, TreatmentDetail } from './Treatments'
import { Contact, BookAppointment } from './Enquiry'
import { Legal } from './Legal'

function Site() {
  const location = useLocation()
  const { pathname } = location
  const navigation = useNavigationType()
  const previous = useRef<typeof location | null>(null)

  useLayoutEffect(() => {
    const prior = previous.current
    previous.current = location
    const destination = location.hash && document.getElementById(location.hash.slice(1))
    if (destination) {
      destination.focus({ preventScroll: true })
      destination.scrollIntoView({ block: 'start' })
      return
    }
    // Keep the browser's back/forward restoration and the scroll position of filtered results.
    if (navigation === 'POP' || (prior?.pathname === pathname && navigation === 'REPLACE' && location.search !== prior.search)) return
    window.scrollTo({ top: 0, behavior: prior?.pathname === pathname ? 'auto' : 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [location, navigation, pathname])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header key={pathname} />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="dental-treatments" element={<TreatmentIndex area="dental" />} />
        <Route path="dental-treatments/:slug" element={<TreatmentDetail area="dental" />} />
        <Route path="aesthetic-treatments" element={<TreatmentIndex area="aesthetic" />} />
        <Route path="aesthetic-treatments/:slug" element={<TreatmentDetail area="aesthetic" />} />
        <Route path="our-doctors" element={<Doctors />} />
        <Route path="patient-stories" element={<Stories />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book-appointment" element={<BookAppointment />} />
        <Route path="privacy-policy" element={<Legal page="privacy" />} />
        <Route path="terms" element={<Legal page="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
}

export default function App() {
  return <BrowserRouter><Site /></BrowserRouter>
}
