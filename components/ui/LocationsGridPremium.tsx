"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, ExternalLink, ArrowRight } from "lucide-react";
import { Location } from "@/content/locations";

interface LocationsGridPremiumProps {
  locations: Location[];
  compact?: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function LocationsGridPremium({
  locations,
  compact = false,
}: LocationsGridPremiumProps) {
  return (
    <motion.div
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {locations.map((location, index) => (
        <motion.div key={location.id} variants={itemVariants}>
          <Card className="group relative h-full overflow-hidden border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 transition-all duration-500 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-between text-xl font-bold text-slate-900">
                <span className="group-hover:text-emerald-700 transition-colors">
                  {location.name}
                </span>
                {!compact && (
                  <Link
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3 rounded-xl bg-slate-50/50 p-3 group-hover:bg-emerald-50/50 transition-colors">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
                <span className="text-sm font-medium text-slate-700">
                  {location.address.full}
                </span>
              </div>
              <a
                href={`tel:${location.phone.replace(/\s/g, "")}`}
                className="flex items-center space-x-3 rounded-xl bg-slate-50/50 p-3 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                <Phone className="h-5 w-5 text-emerald-600" />
                <span>{location.phone}</span>
              </a>
              <a
                href={`mailto:${location.email}`}
                className="flex items-center space-x-3 rounded-xl bg-slate-50/50 p-3 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                <Mail className="h-5 w-5 text-emerald-600" />
                <span className="break-all">{location.email}</span>
              </a>
              {location.hours && (
                <div className="rounded-xl bg-blue-50/50 p-3 text-sm font-medium text-slate-600">
                  <span className="font-semibold">Öffnungszeiten:</span> {location.hours}
                </div>
              )}
              {!compact && (
                <Link
                  href={`/standorte/${location.slug}`}
                  className="mt-4 flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors group/link"
                >
                  Details anzeigen
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

