import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CTABanner } from "@/components/ui/CTABanner";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services } from "@/content/services";
import { mainPhone } from "@/content/locations";
import { CheckCircle2 } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Leistung nicht gefunden",
    };
  }

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const defaultTab = service.tabs?.[0]?.id || "default";

  return (
    <>
      {/* Hero with Image */}
      <section className="relative bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6 flex justify-center lg:justify-start">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 shadow-xl">
                  <service.icon className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="mb-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl text-slate-900">
                {service.title}
              </h1>
              <p className="text-lg text-slate-600 sm:text-xl font-medium">
                {service.description}
              </p>
            </div>
            
            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-2 ring-slate-200/50">
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mb-4 text-7xl">🚗</div>
                    <div className="text-white/80 text-lg font-semibold">
                      {service.title}
                    </div>
                    <div className="text-white/60 text-sm mt-2">
                      Platzhalter für professionelles Bild
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-500/20 blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content with Tabs */}
      {service.tabs && service.tabs.length > 0 ? (
        <section className="py-20">
          <div className="container-custom">
            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className="mb-8 grid w-full grid-cols-2 lg:grid-cols-4">
                {service.tabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {service.tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="mt-8">
                  <div className="mx-auto max-w-4xl">
                    <div className="mb-8">
                      <h2 className="mb-4 text-3xl font-bold">{tab.content.title}</h2>
                      <p className="text-lg text-muted-foreground">
                        {tab.content.description}
                      </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                      {/* Für wen */}
                      <div>
                        <h3 className="mb-4 text-xl font-semibold">Für wen?</h3>
                        <ul className="space-y-2">
                          {tab.content.forWhom.map((item, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Was beinhaltet es */}
                      <div>
                        <h3 className="mb-4 text-xl font-semibold">Was beinhaltet es?</h3>
                        <ul className="space-y-2">
                          {tab.content.includes.map((item, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Ablauf */}
                    <div className="mt-8">
                      <h3 className="mb-4 text-xl font-semibold">Ablauf</h3>
                      <ol className="space-y-3">
                        {tab.content.process.map((step, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                              {index + 1}
                            </span>
                            <span className="text-muted-foreground">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      ) : (
        <section className="py-20">
          <div className="container-custom">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-lg text-muted-foreground">
                Weitere Informationen zu dieser Leistung folgen in Kürze.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold">
              Häufige Fragen zu {service.title}
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  Wie lange dauert die Begutachtung?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Die Dauer der Begutachtung hängt vom Umfang des Schadens ab. In der Regel dauert eine Begutachtung zwischen 30 Minuten und 2 Stunden.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  Was kostet ein Gutachten?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Die Kosten richten sich nach Art und Umfang der Begutachtung. Wir erstellen Ihnen gerne einen kostenlosen Kostenvoranschlag.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  Wann erhalte ich das Gutachten?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  In der Regel erhalten Sie Ihr Gutachten innerhalb von 24-48 Stunden nach der Begutachtung.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Kostenfreie Beratung
              </h2>
              <p className="text-lg text-muted-foreground">
                Kontaktieren Sie uns für eine unverbindliche Beratung zu {service.title}
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <CTABanner
        title="Bereit für Ihr Gutachten?"
        description="Kontaktieren Sie uns noch heute"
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

