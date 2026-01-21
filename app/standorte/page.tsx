import { Metadata } from "next";
import { LocationCard } from "@/components/ui/LocationCard";
import { CTABanner } from "@/components/ui/CTABanner";
import { locations, mainPhone } from "@/content/locations";

export const metadata: Metadata = {
  title: "Standorte",
  description: "Unsere Standorte in Offenbach, Frankfurt, Hanau, Bonn und Dietzenbach",
};

export default function StandortePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Unsere Standorte
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Wir sind für Sie da – an 5 Standorten im Rhein-Main-Gebiet
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Kostenfreie Beratung"
        description="Kontaktieren Sie uns an einem unserer Standorte"
        primaryCta={{
          text: "Jetzt beraten lassen",
          href: "/kontakt",
        }}
        secondaryCta={{
          text: "Jetzt anrufen",
          href: `tel:${mainPhone.replace(/\s/g, "")}`,
        }}
      />
    </>
  );
}

