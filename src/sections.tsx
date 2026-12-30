import { ArrowUpRight, Clock3, MapPin, MessageSquareText, Phone } from 'lucide-react'
import { address, directions, phone, telephone } from './clinic'
import { LocationMap } from './LocationMap'
import { Eyebrow, PhotoSlot, TextLink, WhatsAppLink } from './ui'

export function Gallery({ facilities = false }: { facilities?: boolean }) {
  return <section className={`section gallery-section ${facilities ? '' : 'tinted'}`}>
    <div className="wrap">
      <div className="section-heading centered"><Eyebrow>{facilities ? 'Inside the studio' : 'Our space'}</Eyebrow><h2>{facilities ? 'Clinic facilities' : 'Clinic gallery'}</h2></div>
      <div className="gallery-grid">
        <PhotoSlot label={facilities ? 'Reception area' : 'Clinic exterior'} style="gallery" />
        <PhotoSlot label={facilities ? 'Consultation space' : 'Reception area'} style="gallery" tone="stone" />
        <PhotoSlot label="Treatment room" style="gallery" tone="linen" />
      </div>
    </div>
  </section>
}

export function Reviews({ home = false }: { home?: boolean }) {
  return <section className="section reviews-section">
    <div className="wrap split-section">
      <div className="section-heading"><Eyebrow>Patient stories</Eyebrow><h2>Verified reviews</h2>
        {home && <TextLink to="/patient-stories">View patient stories</TextLink>}
      </div>
      <div className="pending-panel">
        <MessageSquareText size={28} strokeWidth={1.45} aria-hidden="true" />
        <div><h3>Testimonial placeholder</h3><p>Awaiting verified patient feedback and permission to publish from the clinic.</p></div>
      </div>
    </div>
  </section>
}

export function ContactDetails({ standalone = false }: { standalone?: boolean }) {
  return <div className="contact-details">
    <div className="detail-row"><MapPin aria-hidden="true" /><div><h3>Clinic address</h3>
      <address>{address}</address>
      <a href={directions} className="directions-link" target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} /></a>
    </div></div>
    <div className="detail-row"><Phone aria-hidden="true" /><div><h3>{standalone ? 'Call the clinic' : 'Phone & WhatsApp'}</h3>
      <div className="phone-pair"><a className="phone-text" href={telephone}>{phone}</a>{!standalone && <WhatsAppLink className="inline-whatsapp" />}</div>
    </div></div>
    <div className="detail-row"><Clock3 aria-hidden="true" /><div><h3>Clinic hours</h3>
      <p>Hours pending client confirmation.<br />Please call before visiting.</p>
    </div></div>
  </div>
}

export function Visit() {
  return <section className="section" id="visit" tabIndex={-1}>
    <div className="wrap split-section visit-section">
      <div><div className="section-heading"><Eyebrow>Contact & location</Eyebrow><h2>Visit Dentara Studio</h2></div><ContactDetails /></div>
      <LocationMap />
    </div>
  </section>
}
