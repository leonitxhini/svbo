import { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/ui/CTABanner";
import { mainEmail } from "@/content/locations";
import { Briefcase, Users, Heart, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Karriere",
  description: "Werden Sie Teil des SVBO Teams – Karriere bei SVBO Kfz-Sachverständige",
};

export default function KarrierePage() {
  const benefits = [
    {
      icon: Briefcase,
      title: "Abwechslungsreiche Aufgaben",
      description: "Jeden Tag neue Herausforderungen in der Kfz-Begutachtung",
    },
    {
      icon: Users,
      title: "Teamarbeit",
      description: "Arbeiten Sie in einem kompetenten und freundlichen Team",
    },
    {
      icon: Heart,
      title: "Work-Life-Balance",
      description: "Flexible Arbeitszeiten und faire Bezahlung",
    },
    {
      icon: TrendingUp,
      title: "Weiterbildung",
      description: "Regelmäßige Schulungen und Weiterbildungsmöglichkeiten",
    },
  ];

  const jobs = [
    {
      title: "Kfz-Sachverständiger (m/w/d)",
      location: "Rhein-Main-Gebiet",
      type: "Vollzeit",
      description: "Wir suchen einen erfahrenen Kfz-Sachverständigen für Schaden- und Wertgutachten.",
    },
    {
      title: "Auszubildender Kfz-Sachverständiger (m/w/d)",
      location: "Offenbach",
      type: "Ausbildung",
      description: "Starte deine Karriere als Kfz-Sachverständiger bei uns.",
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Karriere bei SVBO
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Werden Sie Teil unseres Teams und gestalten Sie die Zukunft der Kfz-Begutachtung mit
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Warum SVBO?</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index}>
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{benefit.title}</CardTitle>
                      <CardDescription>{benefit.description}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Aktuelle Stellenangebote</h2>
            <div className="space-y-6">
              {jobs.map((job, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{job.title}</CardTitle>
                    <CardDescription>
                      {job.location} • {job.type}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-muted-foreground">{job.description}</p>
                    <Button asChild>
                      <a href={`mailto:${mainEmail}?subject=Bewerbung: ${job.title}`}>
                        Jetzt bewerben
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="mb-4 text-muted-foreground">
                Keine passende Stelle dabei? Wir freuen uns auch über Initiativbewerbungen!
              </p>
              <Button asChild size="lg">
                <a href={`mailto:${mainEmail}?subject=Initiativbewerbung`}>
                  Initiativbewerbung senden
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Bereit für den nächsten Schritt?"
        description="Kontaktieren Sie uns für mehr Informationen"
        primaryCta={{
          text: "Jetzt bewerben",
          href: `mailto:${mainEmail}?subject=Bewerbung`,
        }}
        variant="primary"
      />
    </>
  );
}

