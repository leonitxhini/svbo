"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";

interface HeroPremiumProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  trustBullets?: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroPremium({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  trustBullets,
}: HeroPremiumProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image - Workshop/Automotive Scene */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          {/* Placeholder für Workshop-Bild - kann später durch echtes Bild ersetzt werden */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#1e293b_0%,#0f172a_50%,#1e293b_100%)]"></div>
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 100 0 L 0 0 0 100' fill='none' stroke='%23ffffff' stroke-width='0.5' opacity='0.1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
            }}></div>
          </div>
        </div>
        {/* Overlay für bessere Textlesbarkeit */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/90 z-10"></div>
      </div>

      {/* Animated Gradient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          className="absolute -top-60 -right-60 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-emerald-400/20 to-blue-400/15 blur-3xl"
          animate={{
            x: [0, 150, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-60 -left-60 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/15 blur-3xl"
          animate={{
            x: [0, -150, 0],
            y: [0, -100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-emerald-400/20"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-20 py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content - Left Side */}
          <motion.div
            className="mx-auto max-w-2xl lg:max-w-none text-center lg:text-left relative z-30 lg:pr-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {subtitle && (
              <motion.div variants={itemVariants} className="mb-8">
                <motion.p
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 px-6 py-3 text-sm font-bold uppercase tracking-wider text-emerald-700 ring-2 ring-emerald-200/50 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  {subtitle}
                </motion.p>
              </motion.div>
            )}

            <motion.h1
              variants={itemVariants}
              className="mb-10 text-gradient font-black tracking-tight leading-[0.9]"
            >
              {title}
            </motion.h1>

            {description && (
              <motion.p
                variants={itemVariants}
                className="mb-12 text-2xl md:text-3xl font-bold text-white leading-relaxed"
              >
                {description}
              </motion.p>
            )}

            {trustBullets && trustBullets.length > 0 && (
              <motion.div
                variants={itemVariants}
                className="mb-12 flex flex-wrap justify-center lg:justify-start gap-4"
              >
                {trustBullets.map((bullet, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      delay: 0.8 + index * 0.15,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{ scale: 1.1, rotate: 5, y: -5 }}
                    className="group relative flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-xl px-6 py-4 text-base font-bold text-slate-800 shadow-2xl ring-2 ring-slate-200/50 transition-all"
                  >
                    <motion.div
                      className="h-3 w-3 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 shadow-lg shadow-emerald-500/50"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                    {bullet}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-emerald-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
                  </motion.div>
                ))}
              </motion.div>
            )}

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center lg:items-start justify-center gap-6 sm:flex-row"
            >
              {primaryCta && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="group relative overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600 text-white shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all duration-500 text-lg px-10 py-8 font-black rounded-2xl"
                  >
                    <Link href={primaryCta.href}>
                      <span className="relative z-10 flex items-center">
                        {primaryCta.text}
                        <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ backgroundSize: "200% 200%" }}
                        animate={{
                          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </Link>
                  </Button>
                </motion.div>
              )}
              {secondaryCta && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-3 border-white/30 bg-white/90 backdrop-blur-xl text-slate-800 hover:bg-white hover:border-emerald-500 hover:text-emerald-700 shadow-xl transition-all duration-300 text-lg px-10 py-8 font-bold rounded-2xl"
                  >
                    <a href={secondaryCta.href}>
                      <Phone className="mr-3 h-6 w-6" />
                      {secondaryCta.text}
                    </a>
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>

          {/* Image/Visual - Right Side */}
          <motion.div
            className="relative hidden lg:block z-20 lg:pl-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/20 max-w-full">
              {/* Placeholder für Workshop/Automotive Bild */}
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mb-4 text-6xl">🔧</div>
                    <div className="text-white/80 text-lg font-semibold">
                      Workshop/Automotive Bild
                    </div>
                    <div className="text-white/60 text-sm mt-2">
                      Platzhalter für professionelles Bild
                    </div>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-500/20 blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
