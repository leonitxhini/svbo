# SVBO Kfz-Sachverständige Website

Moderne, hochperformante Website für SVBO Kfz-Sachverständige mit Next.js 14+, TypeScript, TailwindCSS und shadcn/ui.

## Features

- ✅ Modernes, responsives Design (mobile-first)
- ✅ SEO-optimiert (Metadata, JSON-LD, Sitemap, robots.txt)
- ✅ Conversion-fokussiert (mehrere CTAs, Kontaktformular)
- ✅ Accessibility (semantische HTML, ARIA-Labels)
- ✅ Performance-optimiert (Next.js Image, lazy loading)
- ✅ TypeScript für Type Safety
- ✅ Wiederverwendbare Komponenten

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Sprache**: TypeScript
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Forms**: react-hook-form + zod
- **SEO**: next-seo, JSON-LD Schema

## Setup

### Voraussetzungen

- Node.js 18+ und npm

### Installation

1. Abhängigkeiten installieren:
```bash
npm install
```

2. Entwicklungsserver starten:
```bash
npm run dev
```

3. Im Browser öffnen: [http://localhost:3000](http://localhost:3000)

### Build für Production

```bash
npm run build
npm start
```

## Projektstruktur

```
├── app/                    # Next.js App Router Seiten
│   ├── api/               # API Routes
│   ├── leistungen/        # Leistungsseiten
│   ├── standorte/         # Standortseiten
│   └── ...
├── components/            # React Komponenten
│   ├── layout/           # Header, Footer
│   ├── ui/               # UI Komponenten (shadcn)
│   ├── forms/            # Formulare
│   └── seo/              # SEO Komponenten
├── content/               # Content-Datenstrukturen
│   ├── services.ts       # Service-Definitionen
│   └── locations.ts      # Standort-Daten
└── lib/                  # Utilities
```

## Umgebungsvariablen

Erstellen Sie eine `.env.local` Datei (siehe `.env.example`):

```env
# Optional: Für E-Mail-Versand
# RESEND_API_KEY=your_key
# CONTACT_EMAIL=info@svbo-kfz.de

# Optional: Google Maps
# NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
```

## Kontaktformular

Das Kontaktformular sendet aktuell Daten an `/api/contact`. 

**Optionen für E-Mail-Versand:**
1. **Resend** (empfohlen): Einfach zu integrieren
2. **SendGrid**: Professionelle E-Mail-API
3. **Nodemailer + SMTP**: Klassische Lösung
4. **Formspree**: Externer Service

Siehe `app/api/contact/route.ts` für die Implementierung.

## Deployment

### Vercel (empfohlen)

1. Projekt zu GitHub pushen
2. In Vercel importieren
3. Automatisches Deployment

### Andere Plattformen

Das Projekt kann auf jeder Node.js-Plattform deployed werden (z.B. Railway, Render, DigitalOcean).

## SEO

- ✅ Meta Tags (Title, Description, OpenGraph)
- ✅ JSON-LD Schema (Organization, LocalBusiness)
- ✅ Sitemap.xml (automatisch generiert)
- ✅ robots.txt
- ✅ Semantisches HTML

## Performance

- ✅ Next.js Image Optimization
- ✅ Code Splitting
- ✅ Lazy Loading
- ✅ Optimierte Fonts (Geist)

## Accessibility

- ✅ Semantische HTML-Elemente
- ✅ ARIA-Labels wo nötig
- ✅ Keyboard Navigation
- ✅ Focus States
- ✅ Kontrast-konforme Farben

## Anpassungen

### Farben ändern

Bearbeiten Sie `app/globals.css` - die CSS-Variablen für Primary, Accent, etc.

### Content anpassen

- Services: `content/services.ts`
- Standorte: `content/locations.ts`
- Texte: Direkt in den Seiten-Komponenten

### Neue Seiten hinzufügen

1. Neue Datei in `app/[route]/page.tsx` erstellen
2. Route automatisch verfügbar unter `/route`

## Support

Bei Fragen oder Problemen kontaktieren Sie uns.

## Lizenz

Proprietär - Alle Rechte vorbehalten.
