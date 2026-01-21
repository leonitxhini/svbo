import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingCallButton } from "@/components/ui/FloatingCallButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "SVBO Kfz-Sachverständige | Wert- & Schadengutachten | Rhein-Main",
    template: "%s | SVBO Kfz-Sachverständige",
  },
  description: "Professionelle Kfz-Sachverständige für Schaden- und Wertgutachten. PKW, LKW, Motorrad. 24/7 erreichbar in Offenbach, Frankfurt, Hanau, Bonn, Dietzenbach.",
  keywords: ["Kfz-Sachverständige", "Schadengutachten", "Wertgutachten", "Offenbach", "Frankfurt", "Hanau", "Bonn", "Dietzenbach"],
  authors: [{ name: "SVBO Kfz-Sachverständige" }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://svbo-kfz.de",
    siteName: "SVBO Kfz-Sachverständige",
    title: "SVBO Kfz-Sachverständige | Wert- & Schadengutachten",
    description: "Professionelle Kfz-Sachverständige für Schaden- und Wertgutachten. PKW, LKW, Motorrad. 24/7 erreichbar.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://svbo-kfz.de"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <JsonLd />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
