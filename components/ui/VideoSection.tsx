"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play } from "lucide-react";

interface VideoSectionProps {
  videoUrl?: string;
  title?: string;
  description?: string;
}

export function VideoSection({
  videoUrl,
  title = "Tätig im gesamten Kreis Offenbach und Rhein-Main-Gebiet - 24/7 für Sie da",
  description = "Wir sind nicht nur in Offenbach, Frankfurt, Dietzenbach und Hanau aktiv, sondern im gesamten Kreis und Rhein-Main-Gebiet. Wir sind Ihr zuverlässiger Partner, 24 Stunden am Tag, 7 Tage die Woche für Sie da. Kontaktieren Sie uns für eine unverbindliche Beratung oder ein Gutachten.",
}: VideoSectionProps) {
  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              {title}
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              {description}
            </p>
            <div className="pt-4">
              <motion.a
                href="#kontakt"
                className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-8 py-6 text-lg font-black shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Jetzt beraten lassen
                <span>→</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Video Player with Image Background */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl ring-2 ring-slate-200/50 order-1 lg:order-2"
          >
            {videoUrl ? (
              <div className="aspect-video bg-slate-900">
                <iframe
                  src={videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 relative flex items-center justify-center group cursor-pointer overflow-hidden">
                {/* Background Image Placeholder */}
                <div className="absolute inset-0 opacity-40">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#1e293b_0%,#0f172a_50%,#1e293b_100%)]"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-9xl opacity-20">🎥</div>
                  </div>
                </div>
                
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                
                {/* Play Button */}
                <motion.div
                  className="relative z-20 flex h-24 w-24 items-center justify-center rounded-full bg-white/90 backdrop-blur-xl shadow-2xl group-hover:scale-110 transition-transform"
                  whileHover={{ scale: 1.15 }}
                >
                  <Play className="h-12 w-12 text-emerald-600 ml-1" fill="currentColor" />
                </motion.div>
                
                {/* Video Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white z-20">
                  <div className="text-sm font-semibold opacity-90 bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                    Video: Professionelle Gutachtenerstellung
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
