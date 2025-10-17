import { siteConfig } from "@/lib/siteConfig";

export function JsonLdSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand,
    description:
      "Mobile coffee trailer bringing barista-quality coffee to running clubs, sports events, weddings, and more.",
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Roodepoort",
      addressRegion: "Gauteng",
      addressCountry: "ZA",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        addressLocality: "Roodepoort",
        addressRegion: "Gauteng",
        addressCountry: "ZA",
      },
    },
    sameAs: [
      siteConfig.socials.facebook,
      siteConfig.socials.youtube,
      siteConfig.socials.twitter,
    ],
    priceRange: "R20-R50",
    servesCuisine: "Coffee",
    paymentAccepted: "Cash, Card",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
