import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Image as ImageIcon, Info } from 'lucide-react'
import { bookingUrl, whatsapp } from './clinic'

export function Meta({ title, description }: { title: string; description: string }) {
  const { pathname } = useLocation()
  const pageTitle = `${title} | Dentara Studio Lahore`
  useEffect(() => { document.title = pageTitle }, [pageTitle])
  return <>
    <meta name="description" content={description} />
    <meta property="og:site_name" content="Dentara Studio" />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={window.location.origin + pathname} />
    <meta property="og:locale" content="en_PK" />
    <meta name="theme-color" content="#123f34" />
    <meta property="og:description" content={description} />
    <link rel="canonical" href={window.location.origin + pathname} />
  </>
}

export function LogoSlot() {
  return <Link className="logo-slot branded-logo" to="/" aria-label="Dentara Studio — Home">
    <img src="/images/dentara-logo-reference.webp" alt="Dentara Studio" width="370" height="113" />
  </Link>
}

export function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3.45 16.9A9.9 9.9 0 1 1 7.3 20.8L2 22.1z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <path fill="currentColor" d="M9.24 6.97c-.21-.48-.43-.5-.77-.51h-.74c-.3 0-.73.14-1.05.56-.34.4-1.34 1.33-1.34 3.24 0 1.9 1.4 3.75 1.59 4.01.2.25 2.74 4.19 6.66 5.89 3.22 1.39 3.98.87 4.7.81.7-.06 2.3-.94 2.61-1.84.33-.91.33-1.67.23-1.83-.09-.16-.35-.26-.74-.45l-2.66-1.26c-.36-.13-.62-.2-.88.2l-1.23 1.51c-.23.26-.45.29-.84.1-.39-.2-1.64-.61-3.11-1.93-1.15-1.03-1.92-2.31-2.15-2.7-.22-.38-.02-.58.17-.78.17-.17.38-.45.58-.68.2-.23.26-.39.39-.65.13-.25.07-.48-.03-.68L9.24 6.97Z" transform="translate(2.6 2.1) scale(.72)" />
  </svg>
}

export function WhatsAppLink({ className = 'button outline', children = 'WhatsApp' }: { className?: string; children?: ReactNode }) {
  return <a className={className} href={whatsapp()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{children}</a>
}

export function BookLink({ treatment, variant = '', children = 'Book Appointment' }: { treatment?: string; variant?: string; children?: ReactNode }) {
  return <Link to={bookingUrl(treatment)} className={`button ${variant}`}>
    {variant !== 'header-book' && <CalendarDays size={18} strokeWidth={1.7} aria-hidden="true" />}
    {children}
    {variant === 'header-book' && <ArrowUpRight size={17} strokeWidth={1.9} aria-hidden="true" />}
  </Link>
}

export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return <Link to={to} className={`text-link ${className}`}>{children}<ArrowRight size={19} strokeWidth={1.65} aria-hidden="true" /></Link>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>
}

export function Availability() {
  return <p className="availability"><Info size={16} aria-hidden="true" /><span>Treatment availability is pending client confirmation before publication.</span></p>
}

type PhotoProps = {
  label: string
  style?: 'hero' | 'card' | 'portrait' | 'wide' | 'gallery' | 'comparison'
  tone?: 'sand' | 'stone' | 'linen'
  source?: { src: string; alt: string; width: number; height: number }
}

// Photography is optional by design. Only a client-approved original can replace a slot.
export function PhotoSlot({ label, style = 'card', tone = 'sand', source }: PhotoProps) {
  const key = label.toLowerCase()
  const reference = style === 'hero' ? '/images/dental-hero-reference.webp' :
    key.includes('exterior') || key.includes('clinic') || key.includes('studio interior') ? '/images/clinic-exterior-reference.webp' :
    key.includes('aesthetic') || key.includes('skin') ? '/images/aesthetic-room-reference.webp' :
    key.includes('dental') || key.includes('care') ? '/images/dental-room-reference.webp' : undefined
  if (!source && reference) return <div className={`photo-slot ${style}-photo supplied reference-photo`}><img src={reference} alt={label} loading="lazy" /></div>
  if (source) return <div className={`photo-slot ${style}-photo supplied`}>
    <img src={source.src} alt={source.alt} width={source.width} height={source.height} loading={style === 'hero' ? 'eager' : 'lazy'} decoding="async" />
  </div>
  return <div className={`photo-slot ${style}-photo tone-${tone}`} role="img" aria-label={`${label} — client photo placeholder`}>
    <div className="photo-mark" aria-hidden="true">
      <span className="photo-symbol"><ImageIcon strokeWidth={1.25} /></span>
      <span className="photo-label">Client photo placeholder</span>
      <span className="photo-subject">{label}</span>
    </div>
  </div>
}

export function Crumbs({ current, parent }: { current: string; parent?: { label: string; path: string } }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb">
    <Link to="/">Home</Link><ChevronRight size={13} aria-hidden="true" />
    {parent && <><Link to={parent.path}>{parent.label}</Link><ChevronRight size={13} aria-hidden="true" /></>}
    <span aria-current="page">{current}</span>
  </nav>
}

export function PageHero({ current, title, parent, photo, tone, children }: {
  current: string; title: ReactNode; parent?: { label: string; path: string }
  photo?: string; tone?: PhotoProps['tone']; children?: ReactNode
}) {
  return <header className={`page-hero ${!photo ? 'compact' : ''}`}>
    <div className="wrap page-hero-inner">
      <div className="page-intro">
        <Crumbs current={current} parent={parent} />
        <h1>{title}</h1>{children}
      </div>
      {photo && <PhotoSlot label={photo} style="wide" tone={tone} />}
    </div>
  </header>
}

export function Invitation() {
  return <section className="invitation">
    <div className="wrap invitation-inner">
      <div><Eyebrow>Appointments</Eyebrow><h2>Plan your visit to Dentara Studio.</h2></div>
      <BookLink variant="light" />
    </div>
  </section>
}
