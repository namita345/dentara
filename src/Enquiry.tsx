import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react'
import { areas, phone, telephone, whatsapp } from './clinic'
import { treatments } from './treatments'
import { Availability, Crumbs, Eyebrow, Meta, TextLink, WhatsAppIcon, WhatsAppLink } from './ui'
import { ContactDetails } from './sections'
import { LocationMap } from './LocationMap'

function lahoreNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const value = (type: string) => parts.find(p => p.type === type)?.value
  return { date: `${value('year')}-${value('month')}-${value('day')}`, time: `${value('hour')}:${value('minute')}` }
}

function EnquiryForm({ appointment = false }: { appointment?: boolean }) {
  const [params] = useSearchParams()
  const initialTreatment = treatments.find(t => t.slug === params.get('treatment'))?.slug || ''
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState('')
  const card = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLParagraphElement>(null)
  const form = useRef<HTMLFormElement>(null)

  function moveToCard() {
    requestAnimationFrame(() => {
      card.current?.focus({ preventScroll: true })
      card.current?.scrollIntoView({ block: 'start' })
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const target = event.currentTarget
    const data = new FormData(target)
    const get = (name: string) => String(data.get(name) || '').trim()
    const name = get('name'), number = get('phone'), notes = get('notes')
    function invalidate(field: string, error: string) {
      const control = target.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement
      control.setCustomValidity(error)
      control.reportValidity()
    }
    if (!name) return invalidate('name', 'Please enter your name.')
    if (!/^\+?[\d\s().-]+$/.test(number) || !/^\d{7,15}$/.test(number.replace(/\D/g, ''))) return invalidate('phone', 'Please enter a phone number with 7 to 15 digits.')
    const lines = [appointment ? 'Hello Dentara Studio, I would like to request an appointment.' : 'Hello Dentara Studio, I have an enquiry.', '', `Name: ${name}`, `Phone: ${number}`]
    if (appointment) {
      const { date, time } = lahoreNow()
      if (get('date') < date) return invalidate('date', 'Please choose today or a future date in Lahore.')
      if (get('date') === date && get('time') <= time) return invalidate('time', 'Please select a future time in Lahore.')
      const service = treatments.find(t => t.slug === get('treatment'))?.name || 'Not sure — please advise'
      const preferredDate = new Date(`${get('date')}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      lines.push(`Treatment: ${service}`, `Preferred date: ${preferredDate}`, `Preferred time: ${get('time')} (Lahore)`, ...(notes ? [`Notes: ${notes}`] : []), '', 'Please let me know if this appointment is available.')
    } else {
      if (!notes) return invalidate('notes', 'Please enter a message.')
      lines.push('', notes)
    }
    setMessage(lines.join('\n'))
    setCopied('')
    moveToCard()
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied('Copied')
    } catch {
      if (preview.current) window.getSelection()?.selectAllChildren(preview.current)
      setCopied('Text selected — use Copy')
    }
  }

  return <div className="enquiry-card" tabIndex={-1} ref={card}>
    <div hidden={!!message}>
      <h2>{appointment ? 'Appointment request' : 'Send an enquiry'}</h2>
      <p className="form-intro">{appointment ? 'Choose your preferences. You’ll review the request before sending it on WhatsApp.' : 'Prepare a message to send to the clinic on WhatsApp.'}</p>
      <form ref={form} onSubmit={handleSubmit} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')}>
        {appointment && <>
          <label>Treatment<select name="treatment" defaultValue={initialTreatment} required>
            <option value="" disabled>Select a treatment</option>
            <option value="unsure">Not sure — please advise</option>
            {(['dental', 'aesthetic'] as const).map(area => <optgroup key={area} label={areas[area]}>
              {treatments.filter(t => t.area === area).map(t => <option key={t.slug} value={t.slug}>{t.name}</option>)}
            </optgroup>)}
          </select></label>
          <div className="field-pair">
            <label>Preferred date<input name="date" type="date" required min={lahoreNow().date} onChange={() => (form.current?.elements.namedItem('time') as HTMLInputElement)?.setCustomValidity('')} /></label>
            <label>Preferred time <span>(Lahore)</span><input name="time" type="time" required /></label>
          </div>
        </>}
        <div className="field-pair">
          <label>Full name<input name="name" type="text" autoComplete="name" required maxLength={90} /></label>
          <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={25} required /></label>
        </div>
        <label>{appointment ? <>Notes <span>(optional)</span></> : 'Message'}<textarea name="notes" rows={appointment ? 3 : 5} required={!appointment} maxLength={600} aria-describedby="sensitive-hint" /></label>
        <p id="sensitive-hint" className="form-hint">Please don’t include private medical details. <Link to="/privacy-policy">Privacy Policy</Link></p>
        <button type="submit" className="button">{appointment ? 'Review request' : 'Review message'}<ArrowRight size={17} /></button>
      </form>
    </div>
    {message && <div className="form-review" aria-live="polite">
      <Eyebrow>Review before sending</Eyebrow><h2>{appointment ? 'Your request' : 'Your message'}</h2>
      <p ref={preview} className="message-text">{message}</p>
      <p><strong>Nothing has been sent yet.</strong> Open WhatsApp and send the message there.{appointment && ' Your appointment is not confirmed until the clinic confirms it with you.'}</p>
      <a className="button" href={whatsapp(message)} rel="noopener noreferrer" target="_blank"><WhatsAppIcon />Open WhatsApp<ArrowUpRight size={17} /></a>
      <div className="review-tools"><button type="button" onClick={() => { setMessage(''); moveToCard() }}>Edit details</button>
        <button type="button" onClick={copyMessage}>{copied === 'Copied' ? <Check size={15} /> : <Copy size={15} />}{copied || 'Copy message'}</button>
        <button type="button" onClick={() => { form.current?.reset(); setMessage(''); moveToCard() }}>Start over</button>
      </div>
    </div>}
  </div>
}

export function BookAppointment() {
  return <section className="enquiry-page tinted">
    <Meta title="Book Appointment" description="Prepare an appointment request for Dentara Studio, Lahore. Share your preferred treatment, date and time via WhatsApp for confirmation by the clinic." />
    <div className="wrap enquiry-grid">
      <div className="enquiry-copy">
        <Crumbs current="Book appointment" />
        <h1>Book an <em>appointment</em></h1>
        <p className="lead">Send your preferred date and time to Dentara Studio. This is a request, not a confirmed booking.</p>
        <div className="booking-explainer"><MessageCircle size={22} aria-hidden="true" /><p>Unsure which treatment to choose? Select “Not sure” to ask the clinic where to start.</p></div>
        <Availability />
        <a className="booking-call" href={telephone}><Phone size={17} />Call {phone}</a>
      </div>
      <EnquiryForm appointment />
    </div>
  </section>
}

export function Contact() {
  return <>
    <Meta title="Contact Us" description="Call Dentara Studio on 0331 4444549, message the clinic on WhatsApp or get directions to Plot 368, B Block, PCSIR Employees Phase 2, Lahore." />
    <section className="enquiry-page tinted"><div className="wrap enquiry-grid">
      <div className="enquiry-copy"><Crumbs current="Contact" /><h1>Contact <em>us</em></h1>
        <h2 className="sr-only">Contact information</h2>
        <ContactDetails standalone />
        <WhatsAppLink className="button outline">Chat on WhatsApp</WhatsAppLink>
      </div>
      <EnquiryForm />
    </div></section>
    <section id="location" tabIndex={-1} className="wrap section contact-map-section">
      <div className="section-heading"><Eyebrow>Location</Eyebrow><h2>Find the studio</h2></div>
      <LocationMap />
      <TextLink to="/book-appointment">Book an appointment</TextLink>
    </section>
  </>
}
