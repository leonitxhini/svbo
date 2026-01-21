import { Car, Bike, Truck, TrendingUp, Zap, Ruler, Gauge } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: "schadengutachten" | "wertgutachten" | "elektromobilitaet" | "vermessung" | "sportwagen";
  tabs?: {
    id: string;
    label: string;
    content: {
      title: string;
      description: string;
      forWhom: string[];
      includes: string[];
      process: string[];
    };
  }[];
}

export const services: Service[] = [
  {
    id: "schadengutachten",
    title: "Schadengutachten",
    slug: "schadengutachten",
    description: "Professionelle Schadensdokumentation für PKW, Motorrad und LKW",
    icon: Car,
    category: "schadengutachten",
    tabs: [
      {
        id: "pkw",
        label: "PKW",
        content: {
          title: "Schadengutachten für PKW",
          description: "Umfassende Schadensdokumentation für Personenkraftwagen nach Unfällen, Hagelschäden oder anderen Schadensereignissen.",
          forWhom: [
            "Versicherungsnehmer nach Unfällen",
            "Geschädigte bei Fremdverschulden",
            "Kfz-Händler und Werkstätten",
            "Rechtsschutzversicherungen"
          ],
          includes: [
            "Detaillierte Schadensaufnahme",
            "Fotodokumentation aller Schäden",
            "Kostenvoranschlag für Reparaturen",
            "Wertminderungsgutachten",
            "Unfallrekonstruktion bei Bedarf"
          ],
          process: [
            "Anfrage und Terminvereinbarung",
            "Vor-Ort-Begutachtung oder Werkstattbesuch",
            "Detaillierte Schadensaufnahme und Dokumentation",
            "Erstellung des Gutachtens innerhalb von 24-48 Stunden",
            "Übergabe und Erläuterung des Gutachtens"
          ]
        }
      },
      {
        id: "motorrad",
        label: "Motorrad",
        content: {
          title: "Schadengutachten für Motorräder",
          description: "Spezialisierte Begutachtung von Motorradschäden mit Fokus auf Rahmen, Motor und Sicherheitstechnik.",
          forWhom: [
            "Motorradfahrer nach Unfällen",
            "Versicherungsnehmer",
            "Motorradhändler",
            "Werkstätten"
          ],
          includes: [
            "Rahmenvermessung",
            "Motor- und Getriebeschäden",
            "Sicherheitstechnik-Prüfung",
            "Fotodokumentation",
            "Reparaturkostenvoranschlag"
          ],
          process: [
            "Terminvereinbarung",
            "Begutachtung vor Ort",
            "Dokumentation und Analyse",
            "Gutachtenerstellung",
            "Übergabe"
          ]
        }
      },
      {
        id: "lkw",
        label: "LKW",
        content: {
          title: "Schadengutachten für LKW",
          description: "Professionelle Schadensdokumentation für Nutzfahrzeuge und LKW.",
          forWhom: [
            "Speditionen und Transportunternehmen",
            "LKW-Flottenbetreiber",
            "Versicherungen",
            "Werkstätten"
          ],
          includes: [
            "Umfassende Schadensaufnahme",
            "Prüfung der Fahrzeugtechnik",
            "Dokumentation für Versicherungen",
            "Kostenvoranschlag",
            "Verfügbarkeitsprüfung"
          ],
          process: [
            "Anfrage und Termin",
            "Begutachtung",
            "Dokumentation",
            "Gutachtenerstellung",
            "Übergabe"
          ]
        }
      }
    ]
  },
  {
    id: "wertgutachten",
    title: "Wertgutachten",
    slug: "wertgutachten",
    description: "Präzise Fahrzeugbewertung für Gebrauchtwagen, Young- und Oldtimer",
    icon: TrendingUp,
    category: "wertgutachten",
    tabs: [
      {
        id: "gebrauchtwagen",
        label: "Gebrauchtwagen",
        content: {
          title: "Wertgutachten für Gebrauchtwagen",
          description: "Professionelle Bewertung von Gebrauchtwagen für Kauf, Verkauf oder Versicherung.",
          forWhom: [
            "Käufer und Verkäufer",
            "Kfz-Händler",
            "Versicherungen",
            "Gerichte und Notare"
          ],
          includes: [
            "Marktwertbestimmung",
            "Zustandsbewertung",
            "Marktanalyse",
            "Schriftliches Gutachten",
            "Fotodokumentation"
          ],
          process: [
            "Anfrage",
            "Terminvereinbarung",
            "Fahrzeugbegutachtung",
            "Marktanalyse",
            "Gutachtenerstellung"
          ]
        }
      },
      {
        id: "youngtimer",
        label: "Youngtimer",
        content: {
          title: "Wertgutachten für Youngtimer",
          description: "Spezialisierte Bewertung von Youngtimern (Fahrzeuge 20-30 Jahre alt).",
          forWhom: [
            "Youngtimer-Enthusiasten",
            "Sammler",
            "Käufer und Verkäufer",
            "Versicherungen"
          ],
          includes: [
            "Wertbestimmung nach Marktlage",
            "Originalitätsprüfung",
            "Zustandsbewertung",
            "Gutachten",
            "Dokumentation"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Begutachtung",
            "Analyse",
            "Gutachten"
          ]
        }
      },
      {
        id: "oldtimer",
        label: "Oldtimer",
        content: {
          title: "Wertgutachten für Oldtimer",
          description: "Fachkundige Bewertung von Oldtimern und klassischen Fahrzeugen.",
          forWhom: [
            "Oldtimer-Sammler",
            "Händler",
            "Versicherungen (H-Kennzeichen)",
            "Erben und Nachlässe"
          ],
          includes: [
            "Wertbestimmung",
            "Originalitätsprüfung",
            "Zustandsbewertung",
            "Historische Einordnung",
            "Gutachten"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Detaillierte Begutachtung",
            "Forschung und Analyse",
            "Gutachtenerstellung"
          ]
        }
      },
      {
        id: "sonderumbauten",
        label: "Sonderumbauten",
        content: {
          title: "Wertgutachten für Sonderumbauten",
          description: "Bewertung von individuell umgebauten oder modifizierten Fahrzeugen.",
          forWhom: [
            "Fahrzeugbesitzer mit Umbauten",
            "Tuning-Betriebe",
            "Versicherungen",
            "Käufer/Verkäufer"
          ],
          includes: [
            "Bewertung der Umbauten",
            "Wertsteigerung/Minderung",
            "Technische Prüfung",
            "Gutachten",
            "Dokumentation"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Begutachtung",
            "Bewertung",
            "Gutachten"
          ]
        }
      }
    ]
  },
  {
    id: "elektromobilitaet",
    title: "Elektromobilität",
    slug: "elektromobilitaet",
    description: "Spezialisierte Gutachten für E-Fahrzeuge und Batterietechnik",
    icon: Zap,
    category: "elektromobilitaet",
    tabs: [
      {
        id: "e-auto",
        label: "E-Auto",
        content: {
          title: "Gutachten für Elektroautos",
          description: "Fachkundige Begutachtung von Elektrofahrzeugen inklusive Batterie- und Ladetechnik.",
          forWhom: [
            "E-Auto-Besitzer",
            "Versicherungen",
            "Händler",
            "Werkstätten"
          ],
          includes: [
            "Batteriezustandsprüfung",
            "Ladetechnik-Check",
            "Schadensdokumentation",
            "Wertgutachten",
            "Technische Analyse"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Begutachtung",
            "Analyse",
            "Gutachten"
          ]
        }
      },
      {
        id: "e-roller-bike",
        label: "E-Roller/E-Bike",
        content: {
          title: "Gutachten für E-Roller und E-Bikes",
          description: "Professionelle Begutachtung von elektrischen Zweirädern.",
          forWhom: [
            "E-Roller/E-Bike-Besitzer",
            "Versicherungen",
            "Händler"
          ],
          includes: [
            "Batterieprüfung",
            "Schadensdokumentation",
            "Wertgutachten",
            "Technische Prüfung"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Begutachtung",
            "Gutachten"
          ]
        }
      },
      {
        id: "batterietest",
        label: "Batterietest",
        content: {
          title: "Batterietest für E-Fahrzeuge",
          description: "Professionelle Prüfung der Batteriekapazität und -gesundheit bei Elektrofahrzeugen.",
          forWhom: [
            "E-Fahrzeug-Besitzer",
            "Käufer von Gebrauchtwagen",
            "Händler",
            "Versicherungen"
          ],
          includes: [
            "Kapazitätsmessung",
            "Gesundheitszustand",
            "Ladeverhalten",
            "Schriftlicher Bericht",
            "Empfehlungen"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Messung",
            "Analyse",
            "Bericht"
          ]
        }
      }
    ]
  },
  {
    id: "vermessung-pruefungen",
    title: "Vermessung & Prüfungen",
    slug: "vermessung-pruefungen",
    description: "Präzise 3D-Vermessung und technische Prüfungen",
    icon: Ruler,
    category: "vermessung",
    tabs: [
      {
        id: "3d-karosserie",
        label: "3D-Karosserie",
        content: {
          title: "3D-Karosserievermessung",
          description: "Präzise 3D-Vermessung der Fahrzeugkarosserie zur Feststellung von Verformungen.",
          forWhom: [
            "Nach Unfällen",
            "Qualitätssicherung",
            "Werkstätten",
            "Versicherungen"
          ],
          includes: [
            "3D-Vermessung",
            "Vergleich mit Originalmaßen",
            "Verformungsanalyse",
            "Gutachten",
            "Visualisierung"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Vermessung",
            "Analyse",
            "Gutachten"
          ]
        }
      },
      {
        id: "3d-achse",
        label: "3D-Achse",
        content: {
          title: "3D-Achsenvermessung",
          description: "Präzise Vermessung der Fahrzeugachsen zur Feststellung von Achsfehlstellungen.",
          forWhom: [
            "Nach Unfällen",
            "Bei Lenkproblemen",
            "Werkstätten",
            "Versicherungen"
          ],
          includes: [
            "3D-Achsenvermessung",
            "Vergleich mit Sollwerten",
            "Fehlstellungsanalyse",
            "Gutachten"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Vermessung",
            "Analyse",
            "Gutachten"
          ]
        }
      },
      {
        id: "motorradrahmen",
        label: "Motorradrahmen",
        content: {
          title: "Motorradrahmenvermessung",
          description: "Spezialisierte Vermessung von Motorradrahmen nach Unfällen.",
          forWhom: [
            "Motorradfahrer",
            "Werkstätten",
            "Versicherungen"
          ],
          includes: [
            "Rahmenvermessung",
            "Verformungsanalyse",
            "Sicherheitsbewertung",
            "Gutachten"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Vermessung",
            "Analyse",
            "Gutachten"
          ]
        }
      },
      {
        id: "elektronische-fehlersuche",
        label: "Elektronische Fehlersuche",
        content: {
          title: "Elektronische Fehlersuche",
          description: "Professionelle Diagnose von elektronischen Systemen im Fahrzeug.",
          forWhom: [
            "Fahrzeugbesitzer",
            "Werkstätten",
            "Versicherungen"
          ],
          includes: [
            "Diagnose aller Steuergeräte",
            "Fehlercode-Auslesung",
            "Analyse",
            "Bericht",
            "Empfehlungen"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Diagnose",
            "Analyse",
            "Bericht"
          ]
        }
      }
    ]
  },
  {
    id: "sportwagen",
    title: "Sportwagen",
    slug: "sportwagen",
    description: "Spezialisierte Gutachten für Sport- und Hochleistungsfahrzeuge",
    icon: Gauge,
    category: "sportwagen",
    tabs: [
      {
        id: "sportwagen",
        label: "Sportwagen",
        content: {
          title: "Gutachten für Sportwagen",
          description: "Fachkundige Begutachtung von Sport- und Hochleistungsfahrzeugen.",
          forWhom: [
            "Sportwagen-Besitzer",
            "Sammler",
            "Händler",
            "Versicherungen"
          ],
          includes: [
            "Umfassende Begutachtung",
            "Wertgutachten",
            "Schadensdokumentation",
            "Technische Prüfung",
            "Gutachten"
          ],
          process: [
            "Anfrage",
            "Termin",
            "Detaillierte Begutachtung",
            "Analyse",
            "Gutachtenerstellung"
          ]
        }
      }
    ]
  }
];

