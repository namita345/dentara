import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { phone, telephone } from './clinic'
import { Meta, PageHero } from './ui'

const privacy = [
  ['About this notice', 'This draft describes the Dentara Studio website and its enquiry tools. It does not describe how medical records are handled at the clinic. The clinic’s full privacy practices, retention periods and effective date are pending approval.'],
  ['Information you enter', 'The contact and appointment forms use your name, phone number, message and any appointment preferences you enter to prepare a message on your device. Do not include medical records, identification documents or sensitive health information.'],
  ['Sending an enquiry', 'Reviewing the message does not submit it to a booking server. Opening WhatsApp passes the prepared text to WhatsApp. You choose whether to send it to the clinic. The clinic may use your message to respond to your request and arrange a visit.'],
  ['Third-party services', 'WhatsApp handles messages under its own policies. Loading the interactive map or opening directions connects your browser to Google Maps. These providers may process technical information such as your IP address. You can call the clinic instead.'],
  ['Your choices', 'You can edit the message before opening WhatsApp or leave the form without sending it. For questions about information already shared with the clinic, contact the clinic directly.'],
]
const terms = [
  ['Website information', 'This site provides general information about Dentara Studio in Lahore. The content is for information only and does not replace professional advice, diagnosis or an in-person assessment. Do not use the website or messaging forms for emergencies.'],
  ['Treatment information', 'Treatment descriptions are educational. Availability, suitability, fees, risks and expected outcomes must be discussed directly with the clinic. No specific result is promised.'],
  ['Appointment requests', 'Choosing a preferred date or time does not reserve it. A request must be sent to the clinic and an appointment is only arranged once the clinic confirms it. Please contact the clinic directly to change or cancel a visit.'],
  ['Using the site', 'Please provide accurate contact details, use the forms only for genuine enquiries and do not share another person’s private information without permission.'],
  ['External services', 'Links to WhatsApp and Google Maps are provided for convenience. Their own terms and privacy policies apply when you use them.'],
]

export function Legal({ page }: { page: 'privacy' | 'terms' }) {
  const isPrivacy = page === 'privacy'
  const title = isPrivacy ? 'Privacy Policy' : 'Terms'
  return <>
    <Meta title={title} description={`Draft ${title} for the Dentara Studio clinic website, pending client approval.`} />
    <PageHero current={title} title={title}><p className="draft"><FileText size={18} />Draft legal content — pending client approval</p></PageHero>
    <article className="section wrap article-copy legal-copy">
      <p className="legal-intro">This document is for client review and is not final. Effective date to be confirmed.</p>
      {(isPrivacy ? privacy : terms).map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <section><h2>Contact</h2><p>For questions, call Dentara Studio on <a href={telephone}>{phone}</a> or visit the <Link to="/contact">contact page</Link>.</p></section>
    </article>
  </>
}
