import { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationCard } from "@/components/ui/LocationCard";
import { CTABanner } from "@/components/ui/CTABanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { LocationJsonLd } from "@/components/seo/JsonLd";
import { locations, mainPhone } from "@/content/locations";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);

  if (!location) {
    return {
      title: "Standort nicht gefunden",
    };
  }

  return {
    title: `Standort ${location.name}`,
    description: `SVBO Kfz-Sachverständige in ${location.name}. ${location.address.full}`,
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  return (
    <>
      <LocationJsonLd location={location} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Standort {location.name}
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              {location.address.full}
            </p>
          </div>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="mb-4 text-2xl font-bold">Kontakt</h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="mt-1 h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">{location.address.street}</div>
                        <div className="text-muted-foreground">
                          {location.address.zip} {location.address.city}
                        </div>
                      </div>
                    </div>
                    <a
                      href={`tel:${location.phone.replace(/\s/g, "")}`}
                      className="flex items-center space-x-3 text-foreground hover:text-primary"
                    >
                      <Phone className="h-5 w-5 text-primary" />
                      <span className="font-medium">{location.phone}</span>
                    </a>
                    <a
                      href={`mailto:${location.email}`}
                      className="flex items-center space-x-3 text-foreground hover:text-primary"
                    >
                      <Mail className="h-5 w-5 text-primary" />
                      <span className="font-medium">{location.email}</span>
                    </a>
                    {location.hours && (
                      <div className="flex items-start space-x-3">
                        <Clock className="mt-1 h-5 w-5 text-primary" />
                        <div>
                          <div className="font-medium">Öffnungszeiten</div>
                          <div className="text-muted-foreground">{location.hours}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-primary hover:underline"
                  >
                    <span>Route planen</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Map Embed Placeholder */}
              <div className="rounded-lg border bg-gray-100 p-8">
                <div className="flex h-full items-center justify-center text-center text-muted-foreground">
                  <div>
                    <MapPin className="mx-auto mb-4 h-12 w-12" />
                    <p className="font-medium">Karte</p>
                    <p className="text-sm">
                      <a
                        href={location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        In Google Maps öffnen
                      </a>
                    </p>
                  </div>
                </div>
                {/* Optional: Add actual Google Maps embed here */}
                {/* <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(location.address.full)}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                /> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Locations */}
      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Weitere Standorte
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {locations
              .filter((l) => l.id !== location.id)
              .map((loc) => (
                <LocationCard key={loc.id} location={loc} compact />
              ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/standorte"
              className="text-primary hover:underline font-medium"
            >
              Alle Standorte anzeigen →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Kontakt aufnehmen
              </h2>
              <p className="text-lg text-muted-foreground">
                Schreiben Sie uns eine Nachricht oder rufen Sie uns an
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <CTABanner
        title="Bereit für Ihr Gutachten?"
        description={`Kontaktieren Sie uns am Standort ${location.name}`}
        primaryCta={{
          text: "Jetzt beraten lassen",
          href: "/kontakt",
        }}
        secondaryCta={{
          text: "Jetzt anrufen",
          href: `tel:${location.phone.replace(/\s/g, "")}`,
        }}
        variant="primary"
      />
    </>
  );
}

