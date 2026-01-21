import { locations, mainPhone, mainEmail } from "@/content/locations";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SVBO Kfz-Sachverständige",
    description: "Professionelle Kfz-Sachverständige für Schaden- und Wertgutachten. PKW, LKW, Motorrad.",
    url: "https://svbo-kfz.de",
    telephone: mainPhone,
    email: mainEmail,
    address: locations.map((location) => ({
      "@type": "PostalAddress",
      streetAddress: location.address.street,
      addressLocality: location.address.city,
      postalCode: location.address.zip,
      addressCountry: "DE",
    })),
    areaServed: [
      "Offenbach am Main",
      "Frankfurt am Main",
      "Hanau",
      "Bonn",
      "Dietzenbach",
      "Rhein-Main-Gebiet",
    ],
    serviceType: [
      "Schadengutachten",
      "Wertgutachten",
      "Elektromobilität",
      "Vermessung & Prüfungen",
    ],
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}

export function LocationJsonLd({ location }: { location: typeof locations[0] }) {
  const locationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `SVBO Kfz-Sachverständige ${location.name}`,
    description: `Kfz-Sachverständige in ${location.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address.street,
      addressLocality: location.address.city,
      postalCode: location.address.zip,
      addressCountry: "DE",
    },
    telephone: location.phone,
    email: location.email,
    url: `https://svbo-kfz.de/standorte/${location.slug}`,
    openingHours: location.hours || "Mo-Su 00:00-23:59",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }}
    />
  );
}

