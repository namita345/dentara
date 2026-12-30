export const address = 'Plot 368, B Block, PCSIR Employees Phase 2, Lahore 54782, Pakistan'
export const phone = '0331 4444549'
export const doctor = 'Dr. Munazza Yasmeen'
const international = '923314444549'
export const telephone = `tel:+${international}`
export const whatsapp = (message = 'Hello Dentara Studio, I have a question about a visit to the clinic.') => `https://wa.me/${international}?text=${encodeURIComponent(message)}`
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`

export type Area = 'dental' | 'aesthetic'
export const areas: Record<Area, string> = { dental: 'Dental Treatments', aesthetic: 'Aesthetic Treatments' }
export const areaUrl = (area: Area) => `/${area}-treatments`
export const bookingUrl = (treatment?: string) => `/book-appointment${treatment ? `?treatment=${treatment}` : ''}`
