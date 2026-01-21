import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

interface HeroProps {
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

export function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  trustBullets,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-24 sm:py-32 lg:py-40">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl"></div>
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          {subtitle && (
            <p className="mb-4 inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-emerald-700 shadow-sm">
              {subtitle}
            </p>
          )}
          <h1 className="mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-7xl">
            {title}
          </h1>
          {description && (
            <p className="mb-10 text-xl font-medium text-slate-600 sm:text-2xl">
              {description}
            </p>
          )}
          {trustBullets && trustBullets.length > 0 && (
            <div className="mb-12 flex flex-wrap justify-center gap-3">
              {trustBullets.map((bullet, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-lg ring-1 ring-slate-200/50 backdrop-blur-sm"
                >
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  {bullet}
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryCta && (
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-xl shadow-emerald-500/30 hover:from-emerald-700 hover:to-emerald-600 hover:shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300 text-base px-8 py-6"
              >
                <Link href={primaryCta.href}>
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-slate-300 bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white hover:border-emerald-500 hover:text-emerald-700 shadow-lg transition-all duration-300 text-base px-8 py-6"
              >
                <a href={secondaryCta.href}>
                  <Phone className="mr-2 h-5 w-5" />
                  {secondaryCta.text}
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

