import { Metadata } from "next";
import { CTABanner } from "@/components/ui/CTABanner";
import { mainPhone } from "@/content/locations";
import { Shield, Award, Users, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Erfahren Sie mehr über SVBO Kfz-Sachverständige – Ihre Experten für professionelle Gutachten",
};

export default function UeberUnsPage() {
  const values = [
    {
      icon: Shield,
      title: "Zuverlässigkeit",
      description: "Wir stehen für präzise, fundierte Gutachten, die bei Versicherungen und Gerichten anerkannt sind.",
    },
    {
      icon: Award,
      title: "Kompetenz",
      description: "Über 15 Jahre Erfahrung in der Kfz-Begutachtung mit fundiertem Fachwissen.",
    },
    {
      icon: Users,
      title: "Kundennähe",
      description: "Wir nehmen uns Zeit für Sie und beraten Sie persönlich und individuell.",
    },
    {
      icon: Target,
      title: "Schnelligkeit",
      description: "Gutachten innerhalb von 24-48 Stunden – auch Express-Gutachten möglich.",
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Über uns
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Ihre Experten für professionelle Kfz-Gutachten im Rhein-Main-Gebiet
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <div className="prose prose-lg mx-auto">
              <h2 className="mb-6 text-3xl font-bold">Unsere Mission</h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Als erfahrene Kfz-Sachverständige stehen wir für professionelle, präzise und zuverlässige Gutachten. 
                Unser Ziel ist es, Ihnen bei der Schadensregulierung und Fahrzeugbewertung bestmöglich zur Seite zu stehen.
              </p>
              <p className="mb-6 text-lg text-muted-foreground">
                Mit über 15 Jahren Erfahrung im Bereich der Kfz-Begutachtung haben wir uns auf Schaden- und Wertgutachten 
                für PKW, LKW und Motorräder spezialisiert. Wir sind an 5 Standorten im Rhein-Main-Gebiet für Sie da und 
                bieten einen 24/7 Service für Notfälle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <h2 className="mb-12 text-center text-3xl font-bold">Unsere Werte</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center text-3xl font-bold">Zertifikate & Partner</h2>
            <p className="mb-8 text-center text-muted-foreground">
              Wir arbeiten mit führenden Partnern zusammen und halten uns an höchste Qualitätsstandards.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {/* Placeholder für Logos */}
              <div className="flex h-24 w-32 items-center justify-center rounded-lg border bg-white text-sm text-muted-foreground">
                Partner 1
              </div>
              <div className="flex h-24 w-32 items-center justify-center rounded-lg border bg-white text-sm text-muted-foreground">
                Partner 2
              </div>
              <div className="flex h-24 w-32 items-center justify-center rounded-lg border bg-white text-sm text-muted-foreground">
                Partner 3
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Kostenfreie Beratung"
        description="Lassen Sie sich unverbindlich von unseren Experten beraten"
        primaryCta={{
          text: "Jetzt beraten lassen",
          href: "/kontakt",
        }}
        secondaryCta={{
          text: "Jetzt anrufen",
          href: `tel:${mainPhone.replace(/\s/g, "")}`,
        }}
        variant="primary"
      />
    </>
  );
}

