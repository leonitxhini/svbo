import { Metadata } from "next";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CTABanner } from "@/components/ui/CTABanner";
import { services } from "@/content/services";
import { mainPhone } from "@/content/locations";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Übersicht aller Leistungen: Schadengutachten, Wertgutachten, Elektromobilität, Vermessung & Prüfungen, Sportwagen",
};

export default function LeistungenPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Unsere Leistungen
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Professionelle Gutachten und Begutachtungen für alle Fahrzeugtypen
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Kostenfreie Beratung"
        description="Lassen Sie sich unverbindlich beraten – wir helfen Ihnen gerne weiter"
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

