import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Phone, Plus } from 'lucide-react'
import { areas, areaUrl, bookingUrl, phone, telephone, type Area } from './clinic'
import { treatments } from './treatments'
import { Availability, BookLink, Eyebrow, Invitation, Meta, PageHero, TextLink } from './ui'
import { NotFound } from './ClinicPages'

const stockPhotos = {
  dental: [
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=82',
  ],
  aesthetic: [
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=82',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=82',
  ]
} as const

const categories = ['All treatments', 'General', 'Orthodontics', 'Restorative', 'Cosmetic', 'Surgical']

export function TreatmentIndex({ area }: { area: Area }) {
  const dental = area === 'dental'
  const intro = dental ? 'Explore common dental concerns, compare approaches and find questions to take to your consultation.' : 'Read about aesthetic options and what to discuss before deciding on an approach to your skin concerns.'
  const [params, setParams] = useSearchParams()
  const filter = dental && categories.find(c => c.toLowerCase() === params.get('category')) || categories[0]
  const selected = treatments.filter(item => item.area === area && (filter === categories[0] || item.category === filter))
  return <>
    <Meta title={areas[area]} description={intro} />
    <PageHero current={areas[area]} title={<>{dental ? 'Dental' : 'Aesthetic'} <em>treatments</em></>} photo={`${area} care`} tone={dental ? 'sand' : 'stone'}>
      <p>{intro}</p><Availability />
    </PageHero>
    <section className="section catalog" aria-label={areas[area]}>
      <div className="wrap">
        {dental && <div className="filter-row">
          <div className="filter-group" role="group" aria-label="Filter dental treatments by category">
            {categories.map((category, i) => <button key={category} type="button" aria-pressed={category === filter} onClick={() => {
              if (category !== filter) setParams(i === 0 ? {} : { category: category.toLowerCase() }, { replace: true, preventScrollReset: true })
            }}>{category}</button>)}
          </div>
          <span role="status">{selected.length} {selected.length === 1 ? 'treatment' : 'treatments'}</span>
        </div>}
        <div className="treatment-grid">
          {selected.map(item => <article className="treatment-card" key={item.slug}>
            <div className="ref-treatment-thumb"><img src={stockPhotos[area][selected.indexOf(item) % 4]} alt={`Real stock photograph illustrating ${item.name}; not a Dentara patient`} loading="lazy" /></div>
            <Eyebrow>{item.category}</Eyebrow>
            <h2><Link to={`${areaUrl(area)}/${item.slug}`}>{item.name}</Link></h2>
            <p>{item.intro}</p>
            <div className="card-actions"><TextLink to={`${areaUrl(area)}/${item.slug}`}>View details<span className="sr-only"> for {item.name}</span></TextLink>
              <Link to={bookingUrl(item.slug)} className="card-book"><CalendarDays size={16} aria-hidden="true" />Book consultation<span className="sr-only"> for {item.name}</span></Link>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <Invitation />
  </>
}

export function TreatmentDetail({ area }: { area: Area }) {
  const { slug } = useParams()
  const item = treatments.find(t => t.area === area && t.slug === slug)
  if (!item) return <NotFound />
  const overviewLink = areaUrl(area)
  return <>
    <Meta title={item.name} description={item.intro} />
    <PageHero current={item.name} parent={{ path: overviewLink, label: areas[area] }} title={item.name} photo={item.name} tone={area === 'dental' ? 'sand' : 'stone'}>
      <p>{item.intro}</p><Availability />
      <BookLink treatment={item.slug}>Book consultation</BookLink>
    </PageHero>
    <div className="wrap section treatment-layout" key={item.slug}>
      <article className="article-copy">
        <section><h2>Overview</h2><p>{item.overview}</p></section>
        <section><h2>Who might consider it?</h2><p>{item.candidates}</p><p>Only an individual assessment can determine whether a treatment is suitable for you.</p></section>
        <section><h2>Consultation process</h2>
          <ol className="process-list">
            <li><div><h3>Share your priorities</h3><p>Explain what brings you in, your expectations and relevant medical or treatment history.</p></div></li>
            <li><div><h3>Discuss an assessment</h3><p>{item.assessment}</p></div></li>
            <li><div><h3>Consider your next steps</h3><p>Before deciding, ask about alternatives, possible risks, costs, timing and any follow-up care.</p></div></li>
          </ol>
        </section>
        <section className="faqs"><h2>Frequently asked questions</h2>
          {item.questions.map(([q, a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{a}</p></details>)}
          <details><summary>How do I check availability?<Plus size={20} aria-hidden="true" /></summary><p>Call <a href={telephone}>{phone}</a> or prepare a WhatsApp appointment request. Please confirm availability, the treating professional and fees with the clinic before visiting.</p></details>
        </section>
        <p className="article-note">This information is general and is not a diagnosis, a treatment recommendation or a promise of results.</p>
      </article>
      <aside className="booking-aside">
        <div><Eyebrow>Appointments</Eyebrow><h2>Talk to the clinic</h2><p>Request a consultation about {item.name}. The clinic will need to confirm your treatment and preferred time.</p>
          <BookLink treatment={item.slug} /><a className="aside-phone" href={telephone}><Phone size={16} />{phone}</a>
        </div>
        <Link className="back-link" to={overviewLink}><ArrowLeft size={17} />All {area} treatments</Link>
      </aside>
    </div>
  </>
}
