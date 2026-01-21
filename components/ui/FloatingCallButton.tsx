"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { mainPhone } from "@/content/locations";

export function FloatingCallButton() {
  return (
    <motion.a
      href={`tel:${mainPhone.replace(/\s/g, "")}`}
      className="fixed bottom-8 right-8 z-50 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-blue-600 text-white shadow-2xl shadow-emerald-500/60 ring-4 ring-white/80 transition-all hover:scale-110 md:bottom-10 md:right-10 md:h-24 md:w-24"
      initial={{ scale: 0, opacity: 0, rotate: -180 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.15, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Jetzt anrufen"
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-transparent"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <Phone className="h-10 w-10 md:h-12 md:w-12 relative z-10" />
      <motion.span
        className="absolute -top-1 -right-1 flex h-6 w-6"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex h-6 w-6 rounded-full bg-emerald-500"></span>
      </motion.span>
    </motion.a>
  );
}
