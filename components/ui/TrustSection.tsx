"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Award, Users, Star, TrendingUp } from "lucide-react";

interface TrustSectionProps {
  metrics?: {
    iconName: "clock" | "shield" | "award" | "users";
    value: string;
    label: string;
    color: string;
  }[];
  testimonials?: {
    name: string;
    role: string;
    text: string;
    rating: number;
  }[];
}

const iconMap = {
  clock: Clock,
  shield: Shield,
  award: Award,
  users: Users,
};

const defaultMetrics = [
  {
    iconName: "clock" as const,
    value: "24/7",
    label: "Erreichbar",
    color: "emerald",
  },
  {
    iconName: "shield" as const,
    value: "100%",
    label: "Zuverlässig",
    color: "blue",
  },
  {
    iconName: "award" as const,
    value: "15+",
    label: "Jahre Erfahrung",
    color: "amber",
  },
  {
    iconName: "users" as const,
    value: "5000+",
    label: "Zufriedene Kunden",
    color: "purple",
  },
];

const defaultTestimonials = [
  {
    name: "Michael Schmidt",
    role: "Geschäftsführer",
    text: "Schnelle und professionelle Abwicklung. Das Gutachten war detailliert und hat uns bei der Versicherung sehr geholfen.",
    rating: 5,
  },
  {
    name: "Sarah Müller",
    role: "Privatkundin",
    text: "Sehr kompetente Beratung und schnelle Terminvereinbarung. Kann ich nur weiterempfehlen!",
    rating: 5,
  },
];

export function TrustSection({
  metrics = defaultMetrics,
  testimonials = defaultTestimonials,
}: TrustSectionProps) {
  return (
    <section className="relative py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(16 185 129 / 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="container-custom relative z-10">
        {/* Metrics */}
        <motion.div
          className="mb-24 grid grid-cols-2 gap-8 md:grid-cols-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {metrics.map((metric, index) => {
            const Icon = iconMap[metric.iconName];
            const colorClasses = {
              emerald: "from-emerald-500 to-emerald-600 shadow-emerald-500/50",
              blue: "from-blue-500 to-blue-600 shadow-blue-500/50",
              amber: "from-amber-500 to-amber-600 shadow-amber-500/50",
              purple: "from-purple-500 to-purple-600 shadow-purple-500/50",
            };
            return (
              <motion.div
                key={index}
                className="group relative text-center rounded-3xl bg-white p-10 shadow-2xl ring-2 ring-slate-200/50 hover:ring-emerald-300/50 transition-all duration-500 overflow-hidden"
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ y: -8, scale: 1.05 }}
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[metric.color as keyof typeof colorClasses]} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <motion.div
                  className={`relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${colorClasses[metric.color as keyof typeof colorClasses]} text-white shadow-2xl`}
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 to-transparent"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <Icon className="h-12 w-12 relative z-10" />
                </motion.div>
                <motion.h3
                  className="mb-3 text-5xl font-black bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {metric.value}
                </motion.h3>
                <p className="text-base font-bold text-slate-600 uppercase tracking-wider">{metric.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Testimonials */}
        {testimonials && testimonials.length > 0 && (
          <div>
            <motion.h2
              className="mb-16 text-center text-6xl font-black text-gradient"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Was unsere Kunden sagen
            </motion.h2>
            <div className="grid gap-8 md:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="group relative rounded-3xl bg-gradient-to-br from-white to-slate-50 p-10 shadow-2xl ring-2 ring-slate-200/50 overflow-hidden"
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  {/* Gradient Border on Hover */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[2px]">
                    <div className="h-full w-full rounded-3xl bg-white"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="mb-6 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                        >
                          <Star className="h-6 w-6 fill-amber-400 text-amber-400" />
                        </motion.div>
                      ))}
                    </div>
                    <p className="mb-8 text-xl text-slate-700 leading-relaxed font-medium">"{testimonial.text}"</p>
                    <div>
                      <div className="text-lg font-black text-slate-900">{testimonial.name}</div>
                      <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 px-8 py-4 text-lg font-black text-amber-700 ring-2 ring-amber-200 shadow-xl"
                whileHover={{ scale: 1.1 }}
              >
                <TrendingUp className="h-6 w-6" />
                <span>Google Reviews: 4.9/5.0</span>
                <Star className="h-6 w-6 fill-amber-400 text-amber-400" />
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
