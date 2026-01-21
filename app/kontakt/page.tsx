import { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { LocationCard } from "@/components/ui/LocationCard";
import { locations, mainPhone, mainEmail } from "@/content/locations";
import { Phone, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktieren Sie SVBO Kfz-Sachverständige – wir sind für Sie da",
};

export default function KontaktPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100 py-20 sm:py-28">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Kontakt
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Wir sind für Sie da – kontaktieren Sie uns jederzeit
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-2xl font-bold">Nachricht senden</h2>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="mb-6 text-2xl font-bold">Kontaktinformationen</h2>
                <div className="space-y-4">
                  <a
                    href={`tel:${mainPhone.replace(/\s/g, "")}`}
                    className="flex items-center space-x-3 text-lg text-foreground hover:text-primary"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="font-medium">{mainPhone}</span>
                  </a>
                  <a
                    href={`mailto:${mainEmail}`}
                    className="flex items-center space-x-3 text-lg text-foreground hover:text-primary"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="font-medium">{mainEmail}</span>
                  </a>
                  <div className="flex items-start space-x-3 text-lg text-muted-foreground">
                    <MapPin className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">Standorte</div>
                      <div className="mt-1">
                        Offenbach, Frankfurt, Hanau, Bonn, Dietzenbach
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-xl font-semibold">Erreichbarkeit</h3>
                <p className="text-muted-foreground">
                  Wir sind 24/7 für Notfälle erreichbar. Für eine persönliche Beratung 
                  vereinbaren Sie gerne einen Termin an einem unserer Standorte.
                </p>
              </div>

              <div>
                <h3 className="mb-4 text-xl font-semibold">Unsere Standorte</h3>
                <div className="space-y-4">
                  {locations.slice(0, 3).map((location) => (
                    <LocationCard key={location.id} location={location} compact />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

