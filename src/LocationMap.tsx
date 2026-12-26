import { useRef, useState } from 'react'
import { ArrowUpRight, MapPinned, Navigation, X } from 'lucide-react'
import { directions, mapEmbed } from './clinic'

export function LocationMap() {
  const [loaded, setLoaded] = useState(false)
  const frameGroup = useRef<HTMLDivElement>(null)
  const loadButton = useRef<HTMLButtonElement>(null)

  // Connect to Google only on request, and keep directions available without the embed.
  function toggleMap() {
    const focusNext = loaded ? loadButton : frameGroup
    setLoaded(!loaded)
    requestAnimationFrame(() => focusNext.current?.focus({ preventScroll: true }))
  }

  return <div className={`location-map ${loaded ? 'loaded' : ''}`} ref={frameGroup} role="group" aria-label="Clinic map and directions" tabIndex={-1}>
    {loaded ? <>
      <iframe src={mapEmbed} title="Google Maps — Plot 368, B Block, PCSIR Employees Phase 2, Lahore" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className="map-tools">
        <a href={directions} className="directions-link" target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={16} /></a>
        <button type="button" onClick={toggleMap}><X size={17} /> Close map</button>
      </div>
    </> : <div className="map-cover">
      <MapPinned size={38} strokeWidth={1.3} aria-hidden="true" />
      <h3>PCSIR Phase 2, Lahore</h3>
      <p>Load the interactive map from Google to plan your route.</p>
      <div className="map-actions">
        <button type="button" className="button" ref={loadButton} onClick={toggleMap}>Load Google Map</button>
        <a href={directions} className="directions-link" target="_blank" rel="noopener noreferrer"><Navigation size={16} /> Directions</a>
      </div>
    </div>}
  </div>
}
