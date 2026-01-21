import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AGB",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AGPage() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">Allgemeine Geschäftsbedingungen</h1>
          
          <div className="prose prose-lg">
            <h2 className="text-2xl font-semibold">1. Geltungsbereich</h2>
            <p>
              Diese Allgemeinen Geschäftsbedingungen gelten für alle Leistungen der SVBO Kfz-Sachverständige.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">2. Leistungen</h2>
            <p>
              Wir erstellen Gutachten für Schaden- und Wertgutachten für PKW, LKW und Motorräder. 
              Die genauen Leistungen werden im Einzelfall vereinbart.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">3. Preise und Zahlung</h2>
            <p>
              Die Preise richten sich nach unserem aktuellen Leistungskatalog. Alle Preise verstehen sich 
              zuzüglich der gesetzlichen Mehrwertsteuer.
            </p>

            <h2 className="mt-8 text-2xl font-semibold">4. Haftung</h2>
            <p>
              Wir haften für Vorsatz und grobe Fahrlässigkeit. Die Haftung für leichte Fahrlässigkeit ist 
              ausgeschlossen, soweit nicht Schadensersatzansprüche aus der Verletzung des Lebens, des Körpers 
              oder der Gesundheit oder aus der Verletzung wesentlicher Vertragspflichten geltend gemacht werden.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

