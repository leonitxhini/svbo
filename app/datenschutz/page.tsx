import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DatenschutzPage() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">Datenschutzerklärung</h1>
          
          <div className="prose prose-lg">
            <h2 className="text-2xl font-semibold">1. Datenschutz auf einen Blick</h2>
            
            <h3 className="mt-4 text-xl font-semibold">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen 
              Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen 
              Sie persönlich identifiziert werden können.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">2. Datenerfassung auf dieser Website</h2>
            
            <h3 className="mt-4 text-xl font-semibold">Kontaktformular</h3>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular 
              inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall 
              von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>

            <h3 className="mt-4 text-xl font-semibold">Server-Log-Dateien</h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, 
              die Ihr Browser automatisch an uns übermittelt.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">3. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht, Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten zu erhalten. 
              Außerdem haben Sie das Recht auf Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer Daten.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">4. Kontakt</h2>
            <p>
              Bei Fragen zum Datenschutz können Sie uns jederzeit kontaktieren.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

