"use client";

import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  bookingInputClass,
  bookingInputErrorClass,
  FormField,
} from "@/components/booking/FormField";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { locationBlueprints } from "@/config/locations";
import { servicePages } from "@/data/services";
import { trackEvent } from "@/lib/analytics/ga4";
import type { EnquiryApiResponse, FieldErrors } from "@/lib/booking/types";
import {
  getTodayIstDateString,
  validateContactEnquiry,
} from "@/lib/booking/validation";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";

export function ContactEnquiryForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(
    servicePages[0]?.name ?? "Bridal Mehndi"
  );
  const [area, setArea] = useState("Varanasi");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [requirements, setRequirements] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedRef = useRef(false);
  const todayIst = getTodayIstDateString();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const presetArea = params.get("area");
    if (presetArea) {
      queueMicrotask(() => setArea(presetArea));
    }
  }, []);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("booking_form_start", {
      form_type: "contact",
      source_location: "/contact",
    });
  };

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validation = validateContactEnquiry(
      {
        fullName,
        phone,
        email,
        service,
        area,
        eventDate,
        guestCount,
        requirements,
        consent,
      },
      todayIst
    );

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError("Please review the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);
    trackEvent("booking_form_submit", {
      form_type: "contact",
      enquiry_type: "contact",
    });

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: "contact",
          fullName,
          phone,
          email,
          service,
          area,
          eventDate,
          guestCount,
          requirements,
          consent,
          websiteUrl,
        }),
      });

      const data = (await res.json()) as EnquiryApiResponse;
      if (!res.ok || !data.ok) {
        if (!data.ok && data.fieldErrors) setErrors(data.fieldErrors);
        setSubmitError(
          !data.ok
            ? data.message
            : "We could not submit your enquiry. Please try again."
        );
        setSubmitting(false);
        return;
      }

      trackEvent("booking_form_success", {
        form_type: "contact",
        enquiry_type: "contact",
      });
      router.push("/thank-you");
    } catch {
      setSubmitError(
        "Network error while submitting your enquiry. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
      <div className="rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] p-5 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-maroon-800 sm:text-3xl">
          Send a Mehndi Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-ink-700">
          Share your occasion details below and receive an instant enquiry
          reference. You can also connect on WhatsApp when studio channels are
          active.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-ivory-50/90 px-4 py-3 text-xs leading-relaxed text-ink-700">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
            aria-hidden="true"
          />
          <p>
            This submits an enquiry only — dates are not reserved until
            confirmed directly by the studio.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website-url">Website</label>
            <input
              id="contact-website-url"
              type="text"
              name="websiteUrl"
              tabIndex={-1}
              autoComplete="off"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="contact-full-name"
              label="Full Name"
              required
              error={errors.fullName}
            >
              <input
                id="contact-full-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                value={fullName}
                onChange={(e) => {
                  markStarted();
                  setFullName(e.target.value);
                  clearError("fullName");
                }}
                placeholder="e.g., Ananya"
                aria-invalid={Boolean(errors.fullName)}
                className={cn(
                  bookingInputClass,
                  errors.fullName && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="contact-phone"
              label="Mobile Number"
              required
              error={errors.phone}
            >
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={18}
                value={phone}
                onChange={(e) => {
                  markStarted();
                  setPhone(e.target.value);
                  clearError("phone");
                }}
                placeholder="e.g., 98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className={cn(
                  bookingInputClass,
                  errors.phone && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="contact-email"
              label="Email Address"
              error={errors.email}
            >
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                maxLength={120}
                value={email}
                onChange={(e) => {
                  markStarted();
                  setEmail(e.target.value);
                  clearError("email");
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={cn(
                  bookingInputClass,
                  errors.email && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="contact-service"
              label="Preferred Service"
              required
              error={errors.service}
            >
              <select
                id="contact-service"
                value={service}
                onChange={(e) => {
                  markStarted();
                  setService(e.target.value);
                  clearError("service");
                }}
                className={cn(
                  bookingInputClass,
                  errors.service && bookingInputErrorClass
                )}
              >
                {servicePages.map((item) => (
                  <option key={item.slug} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="contact-area"
              label="Varanasi Locality"
              required
              error={errors.area}
            >
              <select
                id="contact-area"
                value={area}
                onChange={(e) => {
                  markStarted();
                  setArea(e.target.value);
                  clearError("area");
                }}
                className={cn(
                  bookingInputClass,
                  errors.area && bookingInputErrorClass
                )}
              >
                {locationBlueprints.map((loc) => (
                  <option key={loc.slug} value={loc.name}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="contact-event-date"
              label="Event Date"
              error={errors.eventDate}
            >
              <input
                id="contact-event-date"
                type="date"
                min={todayIst}
                value={eventDate}
                onChange={(e) => {
                  markStarted();
                  setEventDate(e.target.value);
                  clearError("eventDate");
                }}
                aria-invalid={Boolean(errors.eventDate)}
                className={cn(
                  bookingInputClass,
                  errors.eventDate && bookingInputErrorClass
                )}
              />
            </FormField>
          </div>

          <FormField
            id="contact-guest-count"
            label="Estimated People / Hands"
            error={errors.guestCount}
          >
            <input
              id="contact-guest-count"
              type="number"
              inputMode="numeric"
              min={1}
              max={500}
              value={guestCount}
              onChange={(e) => {
                markStarted();
                setGuestCount(e.target.value);
                clearError("guestCount");
              }}
              placeholder="e.g., 5"
              aria-invalid={Boolean(errors.guestCount)}
              className={cn(
                bookingInputClass,
                errors.guestCount && bookingInputErrorClass
              )}
            />
          </FormField>

          <FormField
            id="contact-requirements"
            label="Message or Design Notes"
            error={errors.requirements}
          >
            <textarea
              id="contact-requirements"
              rows={3}
              maxLength={1500}
              value={requirements}
              onChange={(e) => {
                markStarted();
                setRequirements(e.target.value);
                clearError("requirements");
              }}
              placeholder="Preferred arm length, outfit motifs, or venue timing notes..."
              className={cn(
                bookingInputClass,
                "min-h-[96px] resize-y",
                errors.requirements && bookingInputErrorClass
              )}
            />
          </FormField>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gold-500/40 bg-ivory-50 p-3.5 text-xs leading-relaxed text-ink-900">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                markStarted();
                setConsent(e.target.checked);
                clearError("consent");
              }}
              aria-invalid={Boolean(errors.consent)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-gold-600 accent-maroon-800"
            />
            <span>
              I understand this is an enquiry and does not reserve a date until
              confirmed by the studio.
            </span>
          </label>
          {errors.consent ? (
            <p role="alert" className="text-xs font-medium text-maroon-800">
              {errors.consent}
            </p>
          ) : null}

          <div aria-live="polite">
            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-maroon-700/45 bg-[#fff2f2] px-4 py-3 text-xs font-medium text-maroon-900"
              >
                {submitError}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <WhatsAppBookingButton
              serviceLabel={`${service} Enquiry`}
              sourceLocation="contact_form"
              variant="ivory-gold"
              buttonText="WhatsApp Instead"
              message={buildContactWhatsAppMessage({
                service,
                area,
                eventDate: eventDate || undefined,
              })}
            />

            <button
              type="submit"
              disabled={submitting}
              className="maroon-pill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-7 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(63,11,23,0.48)] transition-transform hover:-translate-y-0.5 disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
