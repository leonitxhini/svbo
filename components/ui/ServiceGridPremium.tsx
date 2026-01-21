"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Sparkles } from "lucide-react";
import { Service } from "@/content/services";

interface ServiceGridPremiumProps {
  services: Service[];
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
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// Service-spezifische Bild-Placeholder
const serviceImages: Record<string, { emoji: string; gradient: string }> = {
  schadengutachten: { emoji: "🚗", gradient: "from-red-500 to-red-600" },
  wertgutachten: { emoji: "💰", gradient: "from-amber-500 to-amber-600" },
  elektromobilitaet: { emoji: "⚡", gradient: "from-cyan-500 to-cyan-600" },
  "vermessung-pruefungen": { emoji: "📐", gradient: "from-purple-500 to-purple-600" },
  sportwagen: { emoji: "🏎️", gradient: "from-pink-500 to-pink-600" },
};

export function ServiceGridPremium({ services }: ServiceGridPremiumProps) {
  return (
    <motion.div
      className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {services.map((service, index) => {
        const Icon = service.icon;
        const colors = [
          "from-emerald-500 to-emerald-600",
          "from-blue-500 to-blue-600",
          "from-purple-500 to-purple-600",
          "from-amber-500 to-amber-600",
          "from-pink-500 to-pink-600",
          "from-cyan-500 to-cyan-600",
        ];
        const colorClass = colors[index % colors.length];
        const serviceImage = serviceImages[service.id] || { emoji: "🚙", gradient: colorClass };
        
        return (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ y: -12, scale: 1.02 }}
            className="group"
          >
            <Card className="relative h-full overflow-hidden border-0 bg-gradient-to-br from-white via-slate-50 to-white transition-all duration-700 hover:shadow-2xl hover:shadow-emerald-500/20 rounded-3xl">
              {/* Animated Gradient Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[2px]">
                <div className="h-full w-full rounded-3xl bg-white"></div>
              </div>
              
              {/* Service Image */}
              <div className="relative h-48 w-full overflow-hidden rounded-t-3xl bg-gradient-to-br from-slate-200 to-slate-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${serviceImage.gradient} opacity-80`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl opacity-30">{serviceImage.emoji}</div>
                </div>
                {/* Placeholder für echtes Bild - kann später durch Image-Komponente ersetzt werden */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_30%,rgba(255,255,255,0.1)_50%,transparent_70%)]"></div>
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-emerald-500/5 group-hover:via-blue-500/5 group-hover:to-purple-500/5 transition-all duration-700 rounded-3xl"></div>
              
              <Link href={`/leistungen/${service.slug}`}>
                <CardHeader className="relative z-10 pb-6 pt-8">
                  <motion.div
                    className={`mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${colorClass} text-white shadow-2xl shadow-emerald-500/40 relative overflow-hidden`}
                    whileHover={{ scale: 1.15, rotate: 12 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                    <Icon className="h-10 w-10 relative z-10" />
                    <Sparkles className="absolute top-1 right-1 h-4 w-4 text-white/80" />
                  </motion.div>
                  <CardTitle className="text-2xl font-black text-slate-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-500 mb-3">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 text-base leading-relaxed font-medium">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex items-center text-base font-black text-emerald-600 group-hover:text-blue-600 transition-colors">
                    Mehr erfahren
                    <motion.div
                      className="ml-3"
                      whileHover={{ x: 8 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
