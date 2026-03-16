export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "One Call Away VAs",
    "alternateName": "One Call Away Virtual Assistants",
    "description": "Premium real-estate virtual assistant and cold-calling agency founded by active wholesalers. Built by deal makers, for deal makers.",
    "url": "https://onecallawayvas.com",
    "logo": "https://onecallawayvas.com/og-image.png",
    "image": "https://onecallawayvas.com/og-image.png",
    "email": "Info@OneCallAwayVAs.com",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "priceRange": "$$",
    "serviceType": [
      "Virtual Assistant Services",
      "Cold Calling Services",
      "Real Estate Lead Generation",
      "Property Investment Support"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "knowsAbout": [
      "Real Estate Wholesaling",
      "Cold Calling",
      "Lead Qualification",
      "Virtual Assistant Services",
      "Property Investment"
    ],
    "sameAs": [
      "https://www.skool.com/onecallaway/about"
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}


