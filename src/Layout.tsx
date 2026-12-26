import { useCallback, useEffect, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, ArrowUp, ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react'
import { address, areas, areaUrl, directions, phone, telephone, type Area } from './clinic'
import { treatments } from './treatments'
import { BookLink, LogoSlot, WhatsAppLink } from './ui'

const navigation: { name: string; to: string; area?: Area }[] = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: areas.dental, to: areaUrl('dental'), area: 'dental' },
  { name: areas.aesthetic, to: areaUrl('aesthetic'), area: 'aesthetic' },
  { name: 'Our Doctors', to: '/our-doctors' },
  { name: 'Patient Stories', to: '/patient-stories' },
  { name: 'Contact', to: '/contact' },
]

export function Header() {
  const [menu, setMenu] = useState(false)
  const [dropdown, setDropdown] = useState<Area | null>(null)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)
  const delay = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hovered = useRef<Area | null>(null)

  function cancelDelay() { if (delay.current) clearTimeout(delay.current) }
  const closeAll = useCallback(() => {
    cancelDelay()
    hovered.current = null
    setMenu(false)
    setDropdown(null)
  }, [])
  function leaveDropdown(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      const area = event.currentTarget.dataset.area
      setDropdown(open => open === area ? null : open)
    }
  }
  useEffect(() => {
    function outside(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) closeAll()
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      if (dropdown) {
        setDropdown(null)
        lastTrigger.current?.focus()
      } else if (menu) {
        setMenu(false)
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1320px)')
    desktop.addEventListener('change', closeAll)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      cancelDelay()
      desktop.removeEventListener('change', closeAll)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [dropdown, menu, closeAll])

  return <>
    <nav className="utility-bar" id="top" tabIndex={-1} aria-label="Clinic contact shortcuts">
      <div className="wrap util-inner">
        <a className="utility-address" href={directions} target="_blank" rel="noopener noreferrer" aria-label="Google Maps directions to Dentara Studio, PCSIR Phase 2, Lahore">
          <MapPin size={15} aria-hidden="true" /><span>PCSIR Phase 2, Lahore</span>
        </a>
        <div className="utility-contact">
          <a href={telephone}><Phone size={14} aria-hidden="true" />{phone}</a>
          <WhatsAppLink className="utility-whatsapp" />
        </div>
      </div>
    </nav>
    <header className="site-header" ref={header} onClick={e => { if ((e.target as Element).closest('a')) closeAll() }}>
      <div className="wrap nav-inner">
        <LogoSlot />
        <div className="mobile-actions">
          <BookLink variant="header-book" />
          <button type="button" className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="primary-navigation" ref={toggle} onClick={() => { setDropdown(null); setMenu(!menu) }}>
            {menu ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
        <nav aria-label="Main" id="primary-navigation" className={`primary-navigation ${menu ? 'open' : ''}`}>
          <ul>
            {navigation.map(({ name, to, area }) => area ? <li className="has-dropdown" data-area={area} key={to}
              onBlur={leaveDropdown}
              onPointerEnter={e => {
                if (menu || e.pointerType !== 'mouse' || window.innerWidth < 1320) return
                cancelDelay()
                if (dropdown === area) return
                hovered.current = area
                lastTrigger.current = e.currentTarget.querySelector('button')
                setDropdown(area)
              }}
              onPointerLeave={e => {
                if (menu || e.pointerType !== 'mouse') return
                cancelDelay()
                const panel = e.currentTarget.querySelector('.dropdown')
                delay.current = setTimeout(() => {
                  if (!panel?.contains(document.activeElement)) setDropdown(null)
                }, 160)
              }}>
              <div className="nav-pair"><NavLink to={to}>{name}</NavLink>
                <button className="dropdown-toggle" type="button" aria-expanded={dropdown === area} aria-controls={`${area}-dropdown`} aria-label={`${name} menu`}
                  onClick={e => {
                    lastTrigger.current = e.currentTarget
                    cancelDelay()
                    setDropdown(dropdown === area && hovered.current !== area ? null : area)
                    hovered.current = null
                  }}>
                  <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
              <div className="dropdown" id={`${area}-dropdown`} hidden={dropdown !== area}>
                <Link className="dropdown-all" to={to}>All {area} treatments<ArrowRight size={16} aria-hidden="true" /></Link>
                {treatments.filter(item => item.area === area).map(item => <Link key={item.slug} to={`${to}/${item.slug}`}>{item.name}</Link>)}
              </div>
            </li> : <li key={to}><NavLink to={to} end>{name}</NavLink></li>)}
          </ul>
          <div className="mobile-contact"><a href={telephone}><Phone size={16} />{phone}</a><WhatsAppLink className="mobile-wa" /></div>
        </nav>
        <div className="desktop-book"><BookLink variant="header-book" /></div>
      </div>
    </header>
  </>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-brand"><LogoSlot /><p>Dental & aesthetic clinic <br />in Lahore, Pakistan.</p></div>
        <div><h3>Studio</h3><Link to="/about">About us</Link><Link to="/our-doctors">Our doctors</Link><Link to="/patient-stories">Patient stories</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Patient links</h3><Link to="/dental-treatments">Dental treatments</Link><Link to="/aesthetic-treatments">Aesthetic treatments</Link><Link to="/book-appointment">Book appointment</Link></div>
        <div><h3>Contact</h3><a href={directions} target="_blank" rel="noopener noreferrer">{address}</a><a href={telephone}>{phone}</a><WhatsAppLink className="footer-wa" /></div>
      </div>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} Dentara Studio</p>
        <div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms</Link></div>
        <a className="back-top" href="#top">Back to top <ArrowUp size={15} /></a>
      </div>
    </div>
  </footer>
}
