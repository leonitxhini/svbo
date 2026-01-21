import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";
import { locations, mainPhone, mainEmail } from "@/content/locations";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300">
      {/* Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
      <div className="container-custom py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <Link href="/" className="inline-block mb-4">
                <Image
                  src="/svbo-logo.svg"
                  alt="SVBO Kfz-Sachverständige Logo"
                  width={200}
                  height={75}
                  className="h-12 w-auto brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                />
              </Link>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Professionelle Gutachten für PKW, LKW & Motorrad
                <br />
                Rhein-Main & Umgebung
              </p>
            </div>
            <div className="space-y-3">
              <a
                href={`tel:${mainPhone.replace(/\s/g, "")}`}
                className="flex items-center text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Phone className="mr-2 h-4 w-4" />
                {mainPhone}
              </a>
              <a
                href={`mailto:${mainEmail}`}
                className="flex items-center text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Mail className="mr-2 h-4 w-4" />
                {mainEmail}
              </a>
            </div>
          </div>

          {/* Leistungen */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider">Leistungen</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Standorte */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider">Standorte</h4>
            <ul className="space-y-2.5">
              {locations.map((location) => (
                <li key={location.id}>
                  <Link
                    href={`/standorte/${location.slug}`}
                    className="flex items-center text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    <MapPin className="mr-2 h-3.5 w-3.5" />
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider">Rechtliches</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/impressum"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <Link
                  href="/agb"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  AGB
                </Link>
              </li>
            </ul>
            <div className="mt-8">
              <h4 className="mb-4 text-sm font-bold text-white uppercase tracking-wider">Social Media</h4>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} SVBO Kfz-Sachverständige. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}

