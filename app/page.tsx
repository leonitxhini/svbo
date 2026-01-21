"use client";

import { motion } from "framer-motion";
import { HeroPremium } from "@/components/ui/HeroPremium";
import { ServiceGridPremium } from "@/components/ui/ServiceGridPremium";
import { LocationsGridPremium } from "@/components/ui/LocationsGridPremium";
import { CTABanner } from "@/components/ui/CTABanner";
import { ProcessTimeline } from "@/components/ui/ProcessTimeline";
import { TrustSection } from "@/components/ui/TrustSection";
import { VideoSection } from "@/components/ui/VideoSection";
import { ContactFormPremium } from "@/components/forms/ContactFormPremium";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services } from "@/content/services";
import { locations, mainPhone } from "@/content/locations";
import Link from "next/link";

export default function Home() {
  const processSteps = [
    {
      title: "Anfrage stellen",
      description: "Kontaktieren Sie uns telefonisch oder über unser Kontaktformular. Wir beraten Sie kostenlos und unverbindlich.",
    },
    {
      title: "Termin vereinbaren",
      description: "Wir vereinbaren einen passenden Termin für die Begutachtung vor Ort oder in unserer Werkstatt.",
    },
    {
      title: "Begutachtung",
      description: "Unser Sachverständiger nimmt Ihr Fahrzeug professionell in Augenschein und dokumentiert alle Schäden detailliert.",
    },
    {
      title: "Gutachten & Abwicklung",
      description: "Sie erhalten Ihr Gutachten innerhalb von 24-48 Stunden. Wir unterstützen Sie bei der Abwicklung mit Versicherungen und Werkstätten.",
    },
  ];

  const faqItems = [
    {
      question: "Wie schnell erhalten ich mein Gutachten?",
      answer: "In der Regel erhalten Sie Ihr Gutachten innerhalb von 24-48 Stunden nach der Begutachtung. Bei dringenden Fällen können wir auch Express-Gutachten anbieten.",
    },
    {
      question: "Was kostet ein Schadengutachten?",
      answer: "Die Kosten richten sich nach Art und Umfang des Schadens sowie dem Fahrzeugtyp. Wir erstellen Ihnen gerne einen kostenlosen Kostenvoranschlag. Kontaktieren Sie uns einfach!",
    },
    {
      question: "Kommen Sie auch zu mir nach Hause?",
      answer: "Ja, wir führen Begutachtungen vor Ort durch. Wir kommen zu Ihnen nach Hause, zur Werkstatt oder an einen anderen vereinbarten Ort im Rhein-Main-Gebiet.",
    },
    {
      question: "Sind Sie 24/7 erreichbar?",
      answer: "Ja, wir sind rund um die Uhr für Notfälle erreichbar. Für dringende Fälle können Sie uns jederzeit kontaktieren.",
    },
    {
      question: "Welche Gebiete decken Sie ab?",
      answer: "Wir sind in Offenbach, Frankfurt, Hanau, Bonn und Dietzenbach vertreten und decken das gesamte Rhein-Main-Gebiet ab.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroPremium
        title="Sachverständige für Wert- & Schadengutachten"
        subtitle="Professionelle Kfz-Begutachtung"
        description="PKW | LKW | Motorrad – Rhein-Main & Umgebung – 24/7 erreichbar"
        primaryCta={{
          text: "Jetzt beraten lassen",
          href: "#kontakt",
        }}
        secondaryCta={{
          text: "Jetzt anrufen",
          href: `tel:${mainPhone.replace(/\s/g, "")}`,
        }}
        trustBullets={["24/7 Service", "schnell", "kompetent", "zuverlässig"]}
      />

      {/* Trust Section */}
      <TrustSection />

      {/* Services Section */}
      <section className="relative py-32 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container-custom relative z-10">
          <div className="mb-20 text-center">
            <h2 className="mb-6 text-6xl md:text-7xl font-black tracking-tight text-gradient">
              Unsere Leistungen
            </h2>
            <p className="mx-auto max-w-3xl text-2xl font-bold text-slate-600">
              Professionelle Gutachten für alle Fahrzeugtypen – schnell, zuverlässig und kompetent
            </p>
          </div>
          <ServiceGridPremium services={services} />
        </div>
      </section>

      {/* Why Important Section */}
      <section className="relative py-32 bg-gradient-to-br from-emerald-50 via-white to-blue-50 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(16 185 129 / 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 relative z-30 lg:pr-8"
            >
              <h2 className="text-5xl md:text-6xl font-black text-gradient">
                Warum Schadendokumentation wichtig ist
              </h2>
              <div className="space-y-6 text-lg text-slate-700 leading-relaxed font-medium">
                <p>
                  Eine professionelle Schadendokumentation ist entscheidend für die reibungslose Abwicklung mit Ihrer Versicherung. 
                  Ein detailliertes Gutachten schützt Sie vor Unterdeckungen und sorgt für eine faire Schadensregulierung.
                </p>
                <p>
                  Unsere Sachverständigen dokumentieren jeden Schaden präzise und erstellen fundierte Gutachten, die bei Versicherungen, 
                  Gerichten und Werkstätten anerkannt sind. So erhalten Sie den vollen Wertersatz, der Ihnen zusteht.
                </p>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl ring-2 ring-slate-200/50 z-20 lg:pl-4 max-w-full"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mb-4 text-7xl">📋</div>
                    <div className="text-white/80 text-lg font-semibold">
                      Schadendokumentation
                    </div>
                    <div className="text-white/60 text-sm mt-2">
                      Platzhalter für professionelles Bild
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-500/20 blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <VideoSection />

      {/* Process Section */}
      <section className="py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="container-custom">
          <div className="mb-20 text-center">
            <h2 className="mb-6 text-6xl md:text-7xl font-black tracking-tight text-gradient">
              So funktioniert's
            </h2>
            <p className="mx-auto max-w-3xl text-2xl font-bold text-slate-600">
              In 4 einfachen Schritten zu Ihrem professionellen Gutachten
            </p>
          </div>
          <div className="mx-auto max-w-5xl">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      {/* Locations Teaser */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="container-custom">
          <div className="mb-20 text-center">
            <h2 className="mb-6 text-6xl md:text-7xl font-black tracking-tight text-gradient">
              Unsere Standorte
            </h2>
            <p className="mx-auto max-w-3xl text-2xl font-bold text-slate-600">
              Wir sind für Sie da – an 5 Standorten im Rhein-Main-Gebiet
            </p>
          </div>
          <LocationsGridPremium locations={locations.slice(0, 3)} compact />
          <div className="mt-16 text-center">
            <Link
              href="/standorte"
              className="inline-flex items-center gap-3 text-xl font-black text-emerald-600 hover:text-blue-600 hover:underline transition-colors"
            >
              Alle Standorte anzeigen
              <span className="text-2xl">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="container-custom">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-6xl md:text-7xl font-black tracking-tight text-gradient">
              Häufige Fragen
            </h2>
            <p className="text-2xl font-bold text-slate-600">Alles was Sie wissen müssen</p>
          </div>
          <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl glass p-10 shadow-2xl md:p-12">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-slate-200">
                    <AccordionTrigger className="text-left text-xl font-black text-slate-900 hover:text-transparent hover:bg-gradient-to-r hover:from-emerald-600 hover:to-blue-600 hover:bg-clip-text transition-all py-6">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-lg text-slate-600 leading-relaxed pt-4 font-medium">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="kontakt" className="relative py-32 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container-custom relative z-10">
          <div className="mx-auto max-w-3xl">
            <div className="mb-16 text-center">
              <h2 className="mb-6 text-6xl md:text-7xl font-black tracking-tight text-gradient">
                Beratung & Kostenvoranschlag
              </h2>
              <p className="text-2xl font-bold text-slate-600">
                Kontaktieren Sie uns für eine kostenlose und unverbindliche Beratung
              </p>
            </div>
            <div className="rounded-3xl glass p-10 shadow-2xl ring-2 ring-white/30 md:p-14">
              <ContactFormPremium />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTABanner
        title="Bereit für Ihr Gutachten?"
        description="Kontaktieren Sie uns noch heute für eine kostenlose Beratung"
        primaryCta={{
          text: "Jetzt beraten lassen",
          href: "#kontakt",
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
