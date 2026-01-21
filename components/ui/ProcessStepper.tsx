import { CheckCircle2 } from "lucide-react";

interface Step {
  title: string;
  description: string;
}

interface ProcessStepperProps {
  steps: Step[];
}

export function ProcessStepper({ steps }: ProcessStepperProps) {
  return (
    <div className="relative">
      {/* Connection Line */}
      <div className="absolute left-8 top-0 h-full w-1 bg-gradient-to-b from-emerald-200 via-emerald-300 to-emerald-200 rounded-full md:left-1/2 md:-translate-x-0.5" />
      
      <div className="space-y-12">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative flex items-start space-x-6 md:items-center group"
          >
            {/* Step Number/Icon */}
            <div className="relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/30 ring-4 ring-white group-hover:scale-110 transition-transform">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent"></div>
              <span className="text-2xl font-extrabold">{index + 1}</span>
            </div>
            
            {/* Content */}
            <div className="flex-1 pt-2 md:pt-0">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
                Schritt {index + 1}
              </div>
              <h3 className="mb-3 text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {step.title}
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

