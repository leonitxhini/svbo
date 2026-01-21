"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";

interface Step {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: Step[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50, scale: 0.9 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="relative">
      {/* Animated Connection Line */}
      <motion.div
        className="absolute left-12 top-0 h-full w-1.5 bg-gradient-to-b from-emerald-200 via-emerald-400 to-emerald-200 rounded-full md:left-1/2 md:-translate-x-0.5 shadow-lg shadow-emerald-500/30"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ originY: 0 }}
      />
      
      <motion.div
        className="space-y-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {steps.map((step, index) => {
          const colors = [
            "from-emerald-500 to-emerald-600",
            "from-blue-500 to-blue-600",
            "from-purple-500 to-purple-600",
            "from-amber-500 to-amber-600",
          ];
          const colorClass = colors[index % colors.length];
          return (
            <motion.div
              key={index}
              className="relative flex items-start space-x-10 md:items-center group"
              variants={itemVariants}
              whileHover={{ x: 10 }}
            >
              {/* Step Number/Icon */}
              <motion.div
                className={`relative z-10 flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${colorClass} text-white shadow-2xl ring-4 ring-white group-hover:scale-110 transition-transform`}
                whileHover={{ rotate: 15, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 to-transparent"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                <span className="text-4xl font-black relative z-10">{index + 1}</span>
                <Sparkles className="absolute top-2 right-2 h-5 w-5 text-white/80" />
              </motion.div>
              
              {/* Content */}
              <div className="flex-1 pt-2 md:pt-0">
                <motion.div
                  className="mb-4 text-xs font-black uppercase tracking-widest text-emerald-600"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  Schritt {index + 1}
                </motion.div>
                <h3 className="mb-5 text-3xl font-black text-slate-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-500">
                  {step.title}
                </h3>
                <p className="text-xl text-slate-600 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
