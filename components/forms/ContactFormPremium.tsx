"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, CheckCircle2, Phone } from "lucide-react";

const contactFormSchema = z.object({
  firstName: z.string().min(2, "Vorname muss mindestens 2 Zeichen lang sein"),
  lastName: z.string().min(2, "Nachname muss mindestens 2 Zeichen lang sein"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  phone: z.string().min(5, "Telefonnummer ist erforderlich"),
  serviceType: z.enum(["schadengutachten", "wertgutachten", "sonstiges"], {
    message: "Bitte wählen Sie eine Beratungsart",
  }),
  message: z.string().optional(),
  privacyAccepted: z.boolean().refine((val) => val === true, {
    message: "Sie müssen der Datenschutzerklärung zustimmen",
  }),
  honeypot: z.string().max(0, "Spam erkannt"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactFormPremium() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      privacyAccepted: false,
      honeypot: "",
    },
  });

  const serviceType = watch("serviceType");

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Fehler beim Senden der Nachricht");
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError("Fehler beim Senden. Bitte versuchen Sie es erneut oder rufen Sie uns an.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-8 text-center ring-1 ring-emerald-200"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-600" />
        </motion.div>
        <h3 className="mb-2 text-2xl font-bold text-emerald-900">
          Nachricht erfolgreich gesendet!
        </h3>
        <p className="text-emerald-700">
          Wir melden uns umgehend bei Ihnen zurück – meist innerhalb von 2 Stunden.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Honeypot */}
      <input
        type="text"
        {...register("honeypot")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-slate-700">
            Vorname <span className="text-red-500">*</span>
          </label>
          <Input
            id="firstName"
            {...register("firstName")}
            placeholder="Max"
            className={`h-12 rounded-xl border-2 transition-all ${
              errors.firstName
                ? "border-red-300 focus:border-red-500"
                : "border-slate-200 focus:border-emerald-500"
            }`}
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-slate-700">
            Nachname <span className="text-red-500">*</span>
          </label>
          <Input
            id="lastName"
            {...register("lastName")}
            placeholder="Mustermann"
            className={`h-12 rounded-xl border-2 transition-all ${
              errors.lastName
                ? "border-red-300 focus:border-red-500"
                : "border-slate-200 focus:border-emerald-500"
            }`}
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
            E-Mail <span className="text-red-500">*</span>
          </label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="max@example.com"
            className={`h-12 rounded-xl border-2 transition-all ${
              errors.email
                ? "border-red-300 focus:border-red-500"
                : "border-slate-200 focus:border-emerald-500"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-700">
            Telefonnummer <span className="text-red-500">*</span>
          </label>
          <Input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="069 12345678"
            className={`h-12 rounded-xl border-2 transition-all ${
              errors.phone
                ? "border-red-300 focus:border-red-500"
                : "border-slate-200 focus:border-emerald-500"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="serviceType" className="mb-2 block text-sm font-semibold text-slate-700">
          Art der Beratung <span className="text-red-500">*</span>
        </label>
        <Select
          value={serviceType}
          onValueChange={(value) => setValue("serviceType", value as any)}
        >
          <SelectTrigger
            id="serviceType"
            className={`h-12 rounded-xl border-2 transition-all ${
              errors.serviceType
                ? "border-red-300 focus:border-red-500"
                : "border-slate-200 focus:border-emerald-500"
            }`}
          >
            <SelectValue placeholder="Bitte wählen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="schadengutachten">Schadengutachten</SelectItem>
            <SelectItem value="wertgutachten">Wertgutachten</SelectItem>
            <SelectItem value="sonstiges">Sonstiges</SelectItem>
          </SelectContent>
        </Select>
        {errors.serviceType && (
          <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
          Nachricht (optional)
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={4}
          className="flex min-h-[100px] w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm ring-offset-white transition-all placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:border-emerald-500"
          placeholder="Beschreiben Sie kurz Ihr Anliegen..."
        />
      </div>

      <div className="flex items-start space-x-3">
        <Checkbox
          id="privacy"
          checked={watch("privacyAccepted")}
          onCheckedChange={(checked) => setValue("privacyAccepted", checked === true)}
          className={`mt-1 ${errors.privacyAccepted ? "border-red-500" : ""}`}
        />
        <label
          htmlFor="privacy"
          className="text-sm leading-relaxed text-slate-600"
        >
          Ich akzeptiere die{" "}
          <a
            href="/datenschutz"
            target="_blank"
            className="font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
          >
            Datenschutzerklärung
          </a>{" "}
          <span className="text-red-500">*</span>
        </label>
      </div>
      {errors.privacyAccepted && (
        <p className="text-sm text-red-600">{errors.privacyAccepted.message}</p>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200"
        >
          {error}
        </motion.div>
      )}

      <div className="pt-4">
        <Button
          type="submit"
          size="lg"
          className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all duration-300 text-base px-8 py-7 font-bold"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Wird gesendet...
            </>
          ) : (
            "Jetzt Beratung anfragen"
          )}
        </Button>
        <p className="mt-4 text-center text-sm text-slate-500">
          <Phone className="mr-1 inline h-4 w-4" />
          Rückruf innerhalb von 2 Stunden garantiert
        </p>
      </div>
    </motion.form>
  );
}

