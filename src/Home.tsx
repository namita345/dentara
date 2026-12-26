import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, HandHeart, MapPin, MessagesSquare, Stethoscope } from 'lucide-react'
import { doctor, directions } from './clinic'
import { Availability, BookLink, Eyebrow, Invitation, Meta, PhotoSlot, TextLink } from './ui'
import { Gallery, Reviews, Visit } from './sections'
import { ClinicSchema } from './ClinicSchema'

const slides = [
  { name: 'Dental care', title: 'Comprehensive', emphasis: 'Dental Care', tone: 'sand', copy: 'General, preventive and advanced dental treatments for a healthy smile.', link: '/dental-treatments', action: 'Explore Treatments' },
  { name: 'Aesthetic care', title: 'Your Skin,', emphasis: 'Our Priority', tone: 'stone', copy: 'Thoughtful aesthetic care and skin treatments tailored to your goals.', link: '/aesthetic-treatments', action: 'Explore Aesthetic Care' },
  { name: 'Meet Dentara Studio', title: 'Your Smile', emphasis: 'Matters Here', tone: 'linen', copy: 'Discover Dentara Studio, your dental and aesthetic clinic in Lahore.', link: '/about', action: 'About Our Clinic' },
] as const

function Carousel() {
  const [slide, setSlide] = useState(0)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return
    const timer = window.setInterval(() => setSlide(current => (current + 1) % slides.length), 6200)
    return () => window.clearInterval(timer)
  }, [paused])
  const move = (distance: number) => setSlide(value => (value + distance + slides.length) % slides.length)
  return <section className="hero" role="region" aria-roledescription="carousel" aria-label="Discover Dentara Studio"
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1) }
    }}
    onTouchStart={e => { swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
    onTouchEnd={e => {
      if (!swipe.current) return
      const dx = e.changedTouches[0].clientX - swipe.current.x
      const dy = e.changedTouches[0].clientY - swipe.current.y
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
      swipe.current = null
    }}>
    <div className="slide-grid" id="hero-slides">
      {slides.map((item, i) => {
        const Title = slide === i ? 'h1' : 'h2'
        return <div key={item.name} className={`slide ${slide === i ? 'current' : ''}`} inert={i !== slide} aria-hidden={slide !== i}
          role="group" aria-roledescription="slide" aria-label={`${i + 1} of 3: ${item.name}`}>
          <div className={`reference-hero-image hero-image-${i}`} aria-hidden="true" />
          <div className="wrap">
            <div className="hero-copy">
              
              <Title className="slide-title">{item.title} <em>{item.emphasis}</em></Title>
              <p>{item.copy}</p>
              <div className="hero-actions"><BookLink /><TextLink to={item.link}>{item.action}</TextLink></div>
            </div>
          </div>
        </div>
      })}
    </div>
    <div className="wrap hero-controls">
      <div className="arrow-pair">
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide" aria-controls="hero-slides"><ArrowLeft size={20} strokeWidth={1.6} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next slide" aria-controls="hero-slides"><ArrowRight size={20} strokeWidth={1.6} /></button>
      </div>
      <div className="slide-progress">
        <span aria-hidden="true">0{slide + 1}</span>
        <div>{slides.map((item, i) => <button key={item.name} type="button" onClick={() => setSlide(i)} aria-label={`Show slide ${i + 1}: ${item.name}`} aria-controls="hero-slides" aria-current={slide === i ? 'true' : undefined} />)}</div>
        <span aria-hidden="true">03</span>
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">Slide {slide + 1} of 3: {slides[slide].name}</span>
    </div>
  </section>
}

function CareIntro() {
  return <section className="care-intro" aria-label="About care at Dentara Studio">
    <div className="wrap care-items">
      <div className="care-item"><span className="care-icon"><HandHeart /></span><div><h2>General Dentistry</h2><p>Routine and preventive care</p></div></div>
      <div className="care-item"><span className="care-icon"><MessagesSquare /></span><div><h2>Dental Implants</h2><p>Replacement solutions</p></div></div>
      <div className="care-item"><span className="care-icon"><Stethoscope /></span><div><h2>Braces & Aligners</h2><p>Orthodontic treatments</p></div></div>
      <a className="care-item" href={directions} target="_blank" rel="noopener noreferrer"><span className="care-icon"><MapPin /></span><div><h2>Aesthetic Care</h2><p>Skin and facial care</p></div></a>
    </div>
  </section>
}

function CareAreas() {
  return <section className="section" id="treatments" tabIndex={-1}>
    <div className="wrap">
      <div className="section-heading centered"><Eyebrow>Our treatments</Eyebrow><h2>Explore your care options</h2></div>
      <div className="care-cards">
        <Link className="care-card" to="/dental-treatments">
          <PhotoSlot label="Dental consultation" />
          <div className="care-card-info"><div><h3>Dental treatments</h3><p>Explore general dentistry, braces, fillings, implants and options for your smile.</p></div><span><ArrowUpRight /></span></div>
        </Link>
        <Link className="care-card" to="/aesthetic-treatments">
          <PhotoSlot label="Aesthetic consultation" tone="stone" />
          <div className="care-card-info"><div><h3>Aesthetic treatments</h3><p>Read about HydraFacial, PRP therapy, skin rejuvenation and chemical peels.</p></div><span><ArrowUpRight /></span></div>
        </Link>
      </div>
      <div className="centered"><Availability /></div>
    </div>
  </section>
}

function StudioPreview() {
  return <section className="tinted section">
    <div className="wrap split-section studio-preview">
      <PhotoSlot label="Dentara Studio interior" style="portrait" tone="linen" />
      <div>
        <div className="section-heading"><Eyebrow>About us</Eyebrow><h2>Meet Dentara Studio</h2></div>
        <p className="lead">A dental and aesthetic clinic in Skin and facial care. Get to know the studio, explore our approach to care and find the information you need for your visit.</p>
        <TextLink to="/about">About the Studio</TextLink>
        <div className="doctor-preview"><Eyebrow>Our doctors</Eyebrow><h3>{doctor}</h3><TextLink to="/our-doctors">View doctor profile</TextLink></div>
      </div>
    </div>
  </section>
}

export function Home() {
  return <>
    <Meta title="Dental & Aesthetic Clinic" description="Explore dental and aesthetic consultations at Dentara Studio, Skin and facial care. Meet Dr. Munazza Yasmeen, contact the clinic or request an appointment." />
    <ClinicSchema />
    <Carousel />
    <CareIntro />
    <CareAreas />
    <StudioPreview />
    <Reviews home />
    <Gallery />
    <Invitation />
    <Visit />
  </>
}
