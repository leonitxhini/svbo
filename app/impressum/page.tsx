import { Metadata } from "next";
import { locations, mainPhone, mainEmail } from "@/content/locations";

export const metadata: Metadata = {
  title: "Impressum",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ImpressumPage() {
  const mainLocation = locations[0]; // Offenbach

  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">Impressum</h1>
          
          <div className="prose prose-lg">
            <h2 className="text-2xl font-semibold">Angaben gemäß § 5 TMG</h2>
            <p>
              SVBO Kfz-Sachverständige
              <br />
              {mainLocation.address.full}
            </p>

            <h2 className="mt-8 text-2xl font-semibold">Kontakt</h2>
            <p>
              Telefon: <a href={`tel:${mainPhone.replace(/\s/g, "")}`}>{mainPhone}</a>
              <br />
              E-Mail: <a href={`mailto:${mainEmail}`}>{mainEmail}</a>
            </p>

            <h2 className="mt-8 text-2xl font-semibold">Verantwortlich für den Inhalt</h2>
            <p>
              SVBO Kfz-Sachverständige
              <br />
              {mainLocation.address.full}
            </p>

            <h2 className="mt-8 text-2xl font-semibold">Haftungsausschluss</h2>
            <h3 className="mt-4 text-xl font-semibold">Haftung für Inhalte</h3>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, 
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
            </p>

            <h3 className="mt-4 text-xl font-semibold">Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen 
              Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter 
              oder Betreiber der Seiten verantwortlich.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

