"use client";

import { ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  bookingInputClass,
  bookingInputErrorClass,
  FormField,
} from "@/components/booking/FormField";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { locationBlueprints } from "@/config/locations";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  WEDDING_GROUP_EVENT_TYPES,
  WEDDING_SERVICE_OPTIONS,
  type EnquiryApiResponse,
  type FieldErrors,
  type WeddingEnquiryInput,
} from "@/lib/booking/types";
import {
  getTodayIstDateString,
  validateWeddingEnquiry,
} from "@/lib/booking/validation";
import { buildWeddingGroupWhatsAppMessage } from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";

const INITIAL_STATE: WeddingEnquiryInput = {
  fullName: "",
  phone: "",
  email: "",
  eventType: WEDDING_GROUP_EVENT_TYPES[0],
  eventDate: "",
  eventLocation: "Varanasi",
  guestCount: "",
  servicesRequired: ["Wedding & Family Mehndi"],
  requirements: "",
  consent: false,
  websiteUrl: "",
};

export function WeddingEnquiryForm() {
  const router = useRouter();
  const [form, setForm] = useState<WeddingEnquiryInput>(INITIAL_STATE);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedRef = useRef(false);
  const todayIst = getTodayIstDateString();

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("booking_form_start", {
      form_type: "wedding_group",
      source_location: "/wedding-enquiry",
    });
  };

  const updateField = <K extends keyof WeddingEnquiryInput>(
    key: K,
    value: WeddingEnquiryInput[K]
  ) => {
    markStarted();
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setSubmitError(null);
  };

  const toggleService = (serviceName: string) => {
    markStarted();
    setForm((prev) => {
      const exists = prev.servicesRequired.includes(serviceName);
      const nextServices = exists
        ? prev.servicesRequired.filter((s) => s !== serviceName)
        : [...prev.servicesRequired, serviceName];
      return { ...prev, servicesRequired: nextServices };
    });
    setErrors((prev) => {
      if (!prev.servicesRequired) return prev;
      const next = { ...prev };
      delete next.servicesRequired;
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validation = validateWeddingEnquiry(form, todayIst);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError("Please review the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);
    trackEvent("booking_form_submit", {
      form_type: "wedding_group",
      enquiry_type: "wedding_group",
    });

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: "wedding_group",
          ...form,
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

      trackEvent("wedding_enquiry_submit", {
        form_type: "wedding_group",
        enquiry_type: "wedding_group",
      });
      trackEvent("booking_form_success", {
        form_type: "wedding_group",
        enquiry_type: "wedding_group",
      });
      router.push("/thank-you");
    } catch {
      setSubmitError(
        "Network error while submitting your enquiry. Please check your connection and try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
      <div className="rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] p-5 sm:p-8 lg:p-10">
        <h2 className="font-serif text-2xl font-bold text-maroon-800 sm:text-3xl">
          Wedding &amp; Group Mehndi Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-ink-700">
          For wedding families, planners, engagement ceremonies, pre-wedding
          functions, and festival group sessions in Varanasi.
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-ivory-50/90 px-4 py-3 text-xs leading-relaxed text-ink-700">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
            aria-hidden="true"
          />
          <p>
            Submitting this form requests availability only — artist allocation
            and scheduling are confirmed after discussion with the studio.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="wedding-website-url">Website</label>
            <input
              id="wedding-website-url"
              type="text"
              name="websiteUrl"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteUrl}
              onChange={(e) => updateField("websiteUrl", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="wedding-full-name"
              label="Contact Name"
              required
              error={errors.fullName}
            >
              <input
                id="wedding-full-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Your full name or planner name"
                aria-invalid={Boolean(errors.fullName)}
                className={cn(
                  bookingInputClass,
                  errors.fullName && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="wedding-phone"
              label="Mobile Number"
              required
              error={errors.phone}
            >
              <input
                id="wedding-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={18}
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="e.g., 98765 43210"
                aria-invalid={Boolean(errors.phone)}
                className={cn(
                  bookingInputClass,
                  errors.phone && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="wedding-email"
              label="Email Address"
              error={errors.email}
            >
              <input
                id="wedding-email"
                type="email"
                autoComplete="email"
                maxLength={120}
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={cn(
                  bookingInputClass,
                  errors.email && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="wedding-event-type"
              label="Event Type"
              required
              error={errors.eventType}
            >
              <select
                id="wedding-event-type"
                value={form.eventType}
                onChange={(e) => updateField("eventType", e.target.value)}
                className={cn(
                  bookingInputClass,
                  errors.eventType && bookingInputErrorClass
                )}
              >
                {WEDDING_GROUP_EVENT_TYPES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="wedding-event-date"
              label="Event Date"
              required
              error={errors.eventDate}
            >
              <input
                id="wedding-event-date"
                type="date"
                min={todayIst}
                value={form.eventDate}
                onChange={(e) => updateField("eventDate", e.target.value)}
                aria-invalid={Boolean(errors.eventDate)}
                className={cn(
                  bookingInputClass,
                  errors.eventDate && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="wedding-guest-count"
              label="Estimated People / Hands"
              required
              error={errors.guestCount}
            >
              <input
                id="wedding-guest-count"
                type="number"
                inputMode="numeric"
                min={1}
                max={500}
                value={form.guestCount}
                onChange={(e) => updateField("guestCount", e.target.value)}
                placeholder="e.g., 20"
                aria-invalid={Boolean(errors.guestCount)}
                className={cn(
                  bookingInputClass,
                  errors.guestCount && bookingInputErrorClass
                )}
              />
            </FormField>

            <FormField
              id="wedding-event-location"
              label="Event Location / Locality"
              required
              className="sm:col-span-2"
              error={errors.eventLocation}
            >
              <input
                id="wedding-event-location"
                type="text"
                list="wedding-varanasi-localities"
                maxLength={160}
                value={form.eventLocation}
                onChange={(e) => updateField("eventLocation", e.target.value)}
                placeholder="Locality or venue area in Varanasi"
                aria-invalid={Boolean(errors.eventLocation)}
                className={cn(
                  bookingInputClass,
                  errors.eventLocation && bookingInputErrorClass
                )}
              />
              <datalist id="wedding-varanasi-localities">
                {locationBlueprints.map((loc) => (
                  <option key={loc.slug} value={loc.name} />
                ))}
              </datalist>
            </FormField>
          </div>

          <fieldset>
            <legend className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-maroon-900">
              Mehndi Services Required{" "}
              <span className="text-maroon-700">*</span>
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {WEDDING_SERVICE_OPTIONS.map((service) => {
                const active = form.servicesRequired.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service)}
                    className={cn(
                      "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-maroon-800 bg-maroon-800 text-ivory-50"
                        : "border-gold-500/45 bg-ivory-50 text-ink-900 hover:bg-gold-100/70"
                    )}
                  >
                    {active ? (
                      <Check className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                    ) : null}
                    <span>{service}</span>
                  </button>
                );
              })}
            </div>
            {errors.servicesRequired ? (
              <p role="alert" className="mt-1.5 text-xs font-medium text-maroon-800">
                {errors.servicesRequired}
              </p>
            ) : null}
          </fieldset>

          <FormField
            id="wedding-requirements"
            label="Additional Requirements"
            hint="Multi-day schedule, preferred timings, or guest coordination notes."
            error={errors.requirements}
          >
            <textarea
              id="wedding-requirements"
              rows={4}
              maxLength={1500}
              value={form.requirements}
              onChange={(e) => updateField("requirements", e.target.value)}
              placeholder="Share event schedule, approximate start time, or specific style requests..."
              className={cn(
                bookingInputClass,
                "min-h-[112px] resize-y",
                errors.requirements && bookingInputErrorClass
              )}
            />
          </FormField>

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gold-500/40 bg-ivory-50 p-4 text-xs leading-relaxed text-ink-900 sm:text-sm">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              className="mt-0.5 h-4.5 w-4.5 shrink-0 rounded border-gold-600 accent-maroon-800"
            />
            <span>
              I understand this enquiry does not confirm artist availability or
              reserve my event date until the studio confirms directly.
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
                className="rounded-xl border border-maroon-700/45 bg-[#fff2f2] px-4 py-3 text-xs font-medium text-maroon-900 sm:text-sm"
              >
                {submitError}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-gold-500/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <WhatsAppBookingButton
              serviceLabel="Wedding & Group Mehndi"
              sourceLocation="wedding_enquiry_form"
              buttonText="Enquire on WhatsApp"
              variant="ivory-gold"
              message={buildWeddingGroupWhatsAppMessage({
                eventType: form.eventType,
                eventDate: form.eventDate || undefined,
                guestCount: form.guestCount || undefined,
              })}
            />

            <button
              type="submit"
              disabled={submitting}
              className="maroon-pill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-8 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(63,11,23,0.48)] transition-transform hover:-translate-y-0.5 disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Group Enquiry</span>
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
