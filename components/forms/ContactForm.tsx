"use client";

import { useState } from "react";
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
import { Loader2, CheckCircle2 } from "lucide-react";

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

export function ContactForm() {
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
      <div className="rounded-lg border bg-green-50 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-green-600" />
        <h3 className="mb-2 text-lg font-semibold text-green-900">
          Nachricht erfolgreich gesendet!
        </h3>
        <p className="text-sm text-green-700">
          Wir melden uns umgehend bei Ihnen zurück.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
          <label htmlFor="firstName" className="mb-2 block text-sm font-medium">
            Vorname <span className="text-destructive">*</span>
          </label>
          <Input
            id="firstName"
            {...register("firstName")}
            placeholder="Max"
            className={errors.firstName ? "border-destructive" : ""}
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-destructive">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className="mb-2 block text-sm font-medium">
            Nachname <span className="text-destructive">*</span>
          </label>
          <Input
            id="lastName"
            {...register("lastName")}
            placeholder="Mustermann"
            className={errors.lastName ? "border-destructive" : ""}
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-destructive">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            E-Mail <span className="text-destructive">*</span>
          </label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="max@example.com"
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Telefonnummer <span className="text-destructive">*</span>
          </label>
          <Input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="069 12345678"
            className={errors.phone ? "border-destructive" : ""}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="serviceType" className="mb-2 block text-sm font-medium">
          Art der Beratung <span className="text-destructive">*</span>
        </label>
        <Select
          value={serviceType}
          onValueChange={(value) => setValue("serviceType", value as any)}
        >
          <SelectTrigger
            id="serviceType"
            className={errors.serviceType ? "border-destructive" : ""}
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
          <p className="mt-1 text-sm text-destructive">
            {errors.serviceType.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Nachricht (optional)
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={4}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Beschreiben Sie kurz Ihr Anliegen..."
        />
      </div>

      <div className="flex items-start space-x-2">
        <Checkbox
          id="privacy"
          checked={watch("privacyAccepted")}
          onCheckedChange={(checked) =>
            setValue("privacyAccepted", checked === true)
          }
          className={errors.privacyAccepted ? "border-destructive" : ""}
        />
        <label
          htmlFor="privacy"
          className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Ich akzeptiere die{" "}
          <a
            href="/datenschutz"
            target="_blank"
            className="text-primary hover:underline"
          >
            Datenschutzerklärung
          </a>{" "}
          <span className="text-destructive">*</span>
        </label>
      </div>
      {errors.privacyAccepted && (
        <p className="text-sm text-destructive">
          {errors.privacyAccepted.message}
        </p>
      )}

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full bg-primary hover:bg-primary/90"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Wird gesendet...
          </>
        ) : (
          "Jetzt Beratung anfragen"
        )}
      </Button>
    </form>
  );
}

