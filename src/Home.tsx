import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Check, HeartPulse, ShieldCheck, Sparkles, CalendarDays, MapPin, Phone, Smile } from 'lucide-react'
import { Meta } from './ui'
import { phone, telephone, directions } from './clinic'
import { ClinicSchema } from './ClinicSchema'

const slides = [
 { eyebrow:'WELCOME TO DENTARA STUDIO',title:'A more confident smile starts here.',description:'Modern dentistry with a personal touch. Discover care designed around your comfort, confidence and long-term wellbeing.',image:'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2000&q=85',cta:'Explore dental care',to:'/dental-treatments'},
 { eyebrow:'PERSONALIZED AESTHETIC CARE',title:'Feel beautifully, naturally you.',description:'Explore thoughtful skin and facial treatments in a calm, professional setting.',image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=85',cta:'Explore aesthetic care',to:'/aesthetic-treatments'},
 { eyebrow:'YOUR NEIGHBORHOOD CLINIC IN LAHORE',title:'Care you can feel good about.',description:'From the first conversation to your follow-up visit, your comfort and questions come first.',image:'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=85',cta:'Get to know us',to:'/about'}
]
const photo = (id:string,w=900)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
const highlights = [
 {icon:ShieldCheck,title:'Care with confidence',text:'Clear explanations and thoughtful treatment planning.'},
 {icon:HeartPulse,title:'Comfort comes first',text:'A calm, welcoming experience from arrival to follow-up.'},
 {icon:Sparkles,title:'A complete approach',text:'Dental and aesthetic treatments in one studio.'}
]
const featured = [
 {title:'General Dentistry',subtitle:'Everyday oral health',image:photo('photo-1606811971618-4486d14f3f99'),to:'/dental-treatments/general-dentistry'},
 {title:'Teeth Whitening',subtitle:'Brighten your smile',image:photo('photo-1609840114035-3c981b782dfe'),to:'/dental-treatments/teeth-whitening'},
 {title:'Dental Implants',subtitle:'Restorative solutions',image:photo('photo-1629909613654-28e377c37b09'),to:'/dental-treatments'},
 {title:'Skin & Aesthetic Care',subtitle:'Refresh with confidence',image:photo('photo-1570172619644-dfd03ed5d881'),to:'/aesthetic-treatments'}
]
const questions = [
 ['How do I book an appointment?','Use the Book Appointment page to send an enquiry, or call the clinic directly. The team will confirm availability.'],
 ['Do you offer both dental and aesthetic treatments?','Yes. Explore our dedicated Dental Treatments and Aesthetic Treatments pages for the available options.'],
 ['Where is Dentara Studio located?','Plot 368, B Block, PCSIR Employees Phase 2, Lahore, Pakistan. Use the directions link for navigation.'],
 ['Can I discuss treatment options before deciding?','Absolutely. A consultation is an opportunity to ask questions and discuss which approach may suit your needs.']
]
export function Home(){
 const [active,setActive]=useState(0)
 const [paused,setPaused]=useState(false)
 const [faq,setFaq]=useState<number|null>(0)
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=window.setInterval(()=>setActive(v=>(v+1)%slides.length),6500);return()=>clearInterval(id)},[paused])
 const change=(delta:number)=>setActive(v=>(v+delta+slides.length)%slides.length)
 return <div className="dtx-home"><Meta title="Dental & Aesthetic Care" description="Dentara Studio offers dental and aesthetic care in PCSIR Phase 2, Lahore."/><ClinicSchema/>
 <section className="dtx-hero" aria-label="Featured care" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
  {slides.map((s,i)=><div className={`dtx-slide ${i===active?'is-active':''}`} key={s.eyebrow} aria-hidden={i!==active} inert={i!==active}>
    <div className="dtx-slide-photo" style={{backgroundImage:`url("${s.image}")`}}/>
    <div className="dtx-slide-overlay"/>
    <div className="dtx-container dtx-slide-content"><div className="dtx-hero-text"><span className="dtx-eyebrow dtx-hero-eyebrow"><span/> {s.eyebrow}</span><h1>{s.title}</h1><p>{s.description}</p><div className="dtx-hero-buttons"><Link className="dtx-button dtx-button-gold" to={s.to}>{s.cta}<ArrowUpRight size={17}/></Link><Link className="dtx-text-link" to="/book-appointment">Book an appointment <ArrowRight size={17}/></Link></div></div></div>
  </div>)}
  <div className="dtx-hero-bottom dtx-container"><div className="dtx-slide-counter"><b>0{active+1}</b><span>/ 0{slides.length}</span><div className="dtx-slide-track">{slides.map((s,i)=><button key={s.eyebrow} className={active===i?'on':''} onClick={()=>setActive(i)} aria-label={`Show slide ${i+1}`}/>)}</div></div><div className="dtx-hero-arrows"><button onClick={()=>change(-1)} aria-label="Previous slide"><ChevronLeft size={21}/></button><button onClick={()=>change(1)} aria-label="Next slide"><ChevronRight size={21}/></button></div></div>
 </section>
 <section className="dtx-trust"><div className="dtx-container dtx-trust-grid">{highlights.map(({icon:Icon,title,text})=><div className="dtx-trust-item" key={title}><span className="dtx-icon"><Icon size={25} strokeWidth={1.5}/></span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
 <section className="dtx-section dtx-intro"><div className="dtx-container dtx-intro-grid"><div className="dtx-intro-visual"><img src="/images/clinic-exterior-reference.webp" alt="Dentara Studio clinic exterior" loading="lazy"/><div className="dtx-image-stamp"><Smile size={24}/><span>Welcome to<br/><strong>Dentara Studio</strong></span></div></div><div className="dtx-intro-copy"><span className="dtx-eyebrow">GET TO KNOW US</span><h2>Thoughtful care.<br/><em>Beautifully personal.</em></h2><p className="dtx-lead">Your visit should feel reassuring, never rushed.</p><p>At Dentara Studio, we believe great care begins with listening. Whether you're exploring a routine dental visit, a smile enhancement, or an aesthetic treatment, we help you understand your options in a welcoming environment.</p><div className="dtx-checks"><span><Check size={16}/>Personalized consultations</span><span><Check size={16}/>Dental & aesthetic services</span><span><Check size={16}/>Convenient Lahore location</span></div><Link to="/about" className="dtx-button dtx-button-green">More about our studio <ArrowUpRight size={17}/></Link></div></div></section>
 <section className="dtx-section dtx-services"><div className="dtx-container"><div className="dtx-section-head"><div><span className="dtx-eyebrow">WHAT WE DO</span><h2>Care for every <em>kind of smile.</em></h2></div><div><p>Explore a selection of our dental and aesthetic treatments, with care tailored to your individual needs.</p><Link to="/dental-treatments" className="dtx-inline-link">All dental treatments <ArrowUpRight size={17}/></Link></div></div><div className="dtx-service-grid">{featured.map((s,i)=><Link to={s.to} className="dtx-service-card" key={s.title}><div className="dtx-service-img"><img src={s.image} alt="" loading="lazy"/><span className="dtx-service-number">0{i+1}</span></div><div className="dtx-service-caption"><div><span>{s.subtitle}</span><h3>{s.title}</h3></div><span className="dtx-circle-arrow"><ArrowUpRight size={20}/></span></div></Link>)}</div></div></section>
 <section className="dtx-care-band"><div className="dtx-care-photo" role="img" aria-label="Modern dental treatment setting"/><div className="dtx-care-copy"><span className="dtx-eyebrow">WHY CHOOSE DENTARA</span><h2>A better experience, <em>from the very first visit.</em></h2><p>We focus on the details that make a difference: taking time to listen, explaining your choices, and creating a comfortable environment for your care.</p><div className="dtx-care-features"><div><ShieldCheck size={22}/><span>Thoughtful treatment planning</span></div><div><HeartPulse size={22}/><span>Patient-focused approach</span></div><div><Sparkles size={22}/><span>Dental and aesthetic care</span></div></div><Link to="/book-appointment" className="dtx-button dtx-button-gold">Plan your visit <ArrowUpRight size={17}/></Link></div></section>
 <section className="dtx-section dtx-journey"><div className="dtx-container"><div className="dtx-center"><span className="dtx-eyebrow">YOUR VISIT</span><h2>Simple steps to <em>feeling confident.</em></h2><p>We make it easy to start a conversation about your care.</p></div><div className="dtx-steps">{[{n:'01',title:'Get in touch',copy:'Call or send an appointment enquiry to tell us what you need.'},{n:'02',title:'Let’s talk',copy:'Discuss your concerns, questions and available treatment options.'},{n:'03',title:'Your care plan',copy:'Choose next steps with a clearer understanding of your options.'}].map(x=><div className="dtx-step" key={x.n}><span>{x.n}</span><h3>{x.title}</h3><p>{x.copy}</p></div>)}</div></div></section>
 <section className="dtx-section dtx-faq"><div className="dtx-container dtx-faq-grid"><div><span className="dtx-eyebrow">GOOD TO KNOW</span><h2>Questions?<br/><em>We’re here to help.</em></h2><p>Find a few helpful answers before your first visit.</p><Link to="/contact" className="dtx-inline-link">Contact our team <ArrowUpRight size={17}/></Link></div><div className="dtx-faq-list">{questions.map(([q,a],i)=><div className={`dtx-faq-item ${faq===i?'open':''}`} key={q}><button onClick={()=>setFaq(faq===i?null:i)} aria-expanded={faq===i}><span>{q}</span><span className="dtx-faq-plus">{faq===i?'−':'+'}</span></button>{faq===i&&<p>{a}</p>}</div>)}</div></div></section>
 <section className="dtx-visit"><div className="dtx-container dtx-visit-inner"><div><span className="dtx-eyebrow">COME SAY HELLO</span><h2>We’d love to <em>meet you.</em></h2><p>Plot 368, B Block, PCSIR Employees Phase 2, Lahore.</p></div><div className="dtx-visit-actions"><a href={telephone} className="dtx-visit-phone"><Phone size={18}/>{phone}</a><a href={directions} target="_blank" rel="noopener noreferrer" className="dtx-button dtx-button-gold">Get directions <MapPin size={17}/></a><Link to="/book-appointment" className="dtx-button dtx-button-outline">Book appointment <CalendarDays size={17}/></Link></div></div></section>
 </div>
}
