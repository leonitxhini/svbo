import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Service } from "@/content/services";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <Card className="group relative h-full overflow-hidden border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 transition-all duration-300 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:via-emerald-500/0 group-hover:to-blue-500/5 transition-all duration-500"></div>
      <Link href={`/leistungen/${service.slug}`}>
        <CardHeader className="relative z-10">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-emerald-500/40 transition-all duration-300">
            <Icon className="h-7 w-7" />
          </div>
          <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{service.title}</CardTitle>
          <CardDescription className="mt-2 text-slate-600">{service.description}</CardDescription>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="flex items-center text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 group-hover:translate-x-1 transition-all duration-300">
            Mehr erfahren
            <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

