import { telephone } from './clinic'

// Structured data deliberately excludes treatments, hours, ratings and staff credentials.
export function ClinicSchema() {
  const clinic = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'Dentara Studio',
    url: `${window.location.origin}/`,
    telephone: telephone.slice(4),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 368, B Block, PCSIR Employees Phase 2',
      addressLocality: 'Lahore',
      postalCode: '54782',
      addressCountry: 'PK',
    },
  }
  return <script type="application/ld+json">{JSON.stringify(clinic)}</script>
}
