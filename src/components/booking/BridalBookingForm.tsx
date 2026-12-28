"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Pencil,
  ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  bookingInputClass,
  bookingInputErrorClass,
  FormField,
} from "@/components/booking/FormField";
import { ReferenceImageUpload } from "@/components/booking/ReferenceImageUpload";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { locationBlueprints } from "@/config/locations";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  BRIDAL_EVENT_TYPES,
  BRIDAL_STYLES,
  BUDGET_RANGE_OPTIONS,
  FEET_MEHNDI_OPTIONS,
  HAND_COVERAGE_OPTIONS,
  type BridalEnquiryInput,
  type EnquiryApiResponse,
  type FeetMehndiValue,
  type FieldErrors,
  type HandCoverageValue,
} from "@/lib/booking/types";
import {
  getTodayIstDateString,
  validateBridalStep,
} from "@/lib/booking/validation";
import { buildBridalWhatsAppMessage } from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const STEPS = [
  { number: 1 as const, label: "Details", title: "Customer Details" },
  { number: 2 as const, label: "Event", title: "Event Details" },
  { number: 3 as const, label: "Mehndi", title: "Mehndi Requirements" },
  { number: 4 as const, label: "Extras", title: "Additional Information" },
  { number: 5 as const, label: "Review", title: "Review & Submit Enquiry" },
];

type StepNumber = (typeof STEPS)[number]["number"];

const INITIAL_FORM: BridalEnquiryInput = {
  fullName: "",
  phone: "",
  email: "",
  eventDate: "",
  eventLocation: "Varanasi",
  city: "Varanasi",
  venue: "",
  eventType: BRIDAL_EVENT_TYPES[0],
  bridalStyle: BRIDAL_STYLES[0],
  preferredDesign: "",
  handCoverage: "full_hands",
  feetMehndi: "undecided",
  additionalFamilyBookings: false,
  guestCount: "",
  budgetRange: BUDGET_RANGE_OPTIONS[0],
  requirements: "",
  consent: false,
  websiteUrl: "",
};

export function BridalBookingForm() {
  const router = useRouter();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState<StepNumber>(1);
  const [form, setForm] = useState<BridalEnquiryInput>(INITIAL_FORM);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startedRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const todayIst = getTodayIstDateString();

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("booking_form_start", {
      form_type: "bridal",
      source_location: "/book-bridal-mehndi",
    });
  };

  const updateField = <K extends keyof BridalEnquiryInput>(
    key: K,
    value: BridalEnquiryInput[K]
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

  const focusStepHeading = () => {
    window.setTimeout(() => {
      headingRef.current?.focus();
    }, 60);
  };

  const handleNext = () => {
    const stepErrors = validateBridalStep(step, form, todayIst);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setSubmitError("Please fix the highlighted fields to continue.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    trackEvent("booking_form_step_complete", {
      form_type: "bridal",
      step_number: step,
      step_name: STEPS[step - 1]?.label ?? `step_${step}`,
    });
    if (step < 5) {
      setStep((step + 1) as StepNumber);
      focusStepHeading();
    }
  };

  const handleBack = () => {
    setSubmitError(null);
    if (step > 1) {
      setStep((step - 1) as StepNumber);
      focusStepHeading();
    }
  };

  const jumpToStep = (target: StepNumber) => {
    setSubmitError(null);
    setStep(target);
    focusStepHeading();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 5) {
      handleNext();
      return;
    }
    if (submitting) return;

    const allErrors = validateBridalStep(5, form, todayIst);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setSubmitError("Please review the required fields before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    trackEvent("booking_form_submit", {
      form_type: "bridal",
      enquiry_type: "bridal",
      has_reference_image: Boolean(referenceFile),
    });

    try {
      const payload = new FormData();
      payload.set("enquiryType", "bridal");
      payload.set("fullName", form.fullName);
      payload.set("phone", form.phone);
      payload.set("email", form.email ?? "");
      payload.set("eventDate", form.eventDate);
      payload.set("eventLocation", form.eventLocation);
      payload.set("city", form.city);
      payload.set("venue", form.venue ?? "");
      payload.set("eventType", form.eventType);
      payload.set("bridalStyle", form.bridalStyle);
      payload.set("preferredDesign", form.preferredDesign ?? "");
      payload.set("handCoverage", form.handCoverage);
      payload.set("feetMehndi", form.feetMehndi);
      payload.set(
        "additionalFamilyBookings",
        String(form.additionalFamilyBookings)
      );
      payload.set("guestCount", form.guestCount ?? "");
      payload.set("budgetRange", form.budgetRange ?? "");
      payload.set("requirements", form.requirements ?? "");
      payload.set("consent", String(form.consent));
      payload.set("websiteUrl", form.websiteUrl ?? "");
      if (referenceFile) {
        payload.set("referenceImage", referenceFile);
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: payload,
      });

      const data = (await res.json()) as EnquiryApiResponse;
      if (!res.ok || !data.ok) {
        if (!data.ok && data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          !data.ok
            ? data.message
            : "We could not submit your enquiry. Please try again."
        );
        setSubmitting(false);
        return;
      }

      trackEvent("booking_form_success", {
        form_type: "bridal",
        enquiry_type: "bridal",
        has_reference_image: Boolean(referenceFile),
      });
      router.push("/thank-you");
    } catch {
      setSubmitError(
        "Network error while submitting your enquiry. Please check your connection and try again."
      );
      setSubmitting(false);
    }
  };

  const handCoverageLabel =
    HAND_COVERAGE_OPTIONS.find((opt) => opt.value === form.handCoverage)?.label ??
    form.handCoverage;
  const feetLabel =
    FEET_MEHNDI_OPTIONS.find((opt) => opt.value === form.feetMehndi)?.label ??
    form.feetMehndi;

  const progressPct = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
      <div className="rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] p-5 sm:p-8 lg:p-10">
        {/* Progress Indicator */}
        <div aria-label="Booking progress" className="mb-7">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 sm:hidden">
            <span>
              Step {step} of {STEPS.length}
            </span>
            <span className="text-maroon-800">{STEPS[step - 1]?.label}</span>
          </div>

          <div className="relative mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-gold-500/20 sm:hidden">
            <div
              className="maroon-pill-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.max(12, progressPct)}%` }}
            />
          </div>

          <ol className="hidden items-center justify-between gap-2 sm:flex">
            {STEPS.map((item) => {
              const isCompleted = item.number < step;
              const isCurrent = item.number === step;
              return (
                <li key={item.number} className="flex min-w-0 flex-1 items-center gap-2">
                  <button
                    type="button"
                    disabled={item.number > step}
                    onClick={() => jumpToStep(item.number)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={cn(
                      "flex min-h-[42px] items-center gap-2 rounded-full px-3 py-1.5 text-left transition-colors",
                      isCurrent
                        ? "maroon-pill-gradient text-white shadow-sm"
                        : isCompleted
                          ? "border border-gold-500/50 bg-ivory-50 text-maroon-900 hover:bg-gold-100"
                          : "cursor-not-allowed bg-ivory-100/70 text-ink-500"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        isCurrent
                          ? "bg-gold-400 text-maroon-950"
                          : isCompleted
                            ? "bg-maroon-800 text-gold-200"
                            : "bg-gold-500/25 text-ink-600"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        item.number
                      )}
                    </span>
                    <span className="truncate text-xs font-semibold tracking-wide">
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Important Enquiry Disclaimer */}
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-ivory-50/90 px-4 py-3 text-xs leading-relaxed text-ink-700">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
            aria-hidden="true"
          />
          <p>
            Submitting this form sends a <strong className="text-maroon-900">booking enquiry</strong> — it
            does not automatically reserve your wedding date. Availability and
            details are confirmed directly by the studio.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Honeypot field — hidden from humans & screen readers */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="bridal-website-url">Website</label>
            <input
              id="bridal-website-url"
              type="text"
              name="websiteUrl"
              tabIndex={-1}
              autoComplete="off"
              value={form.websiteUrl}
              onChange={(e) => updateField("websiteUrl", e.target.value)}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div className="border-b border-gold-500/25 pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  Step {step} of {STEPS.length}
                </p>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-1 font-serif text-2xl font-bold text-maroon-800 outline-none sm:text-3xl"
                >
                  {STEPS[step - 1]?.title}
                </h2>
              </div>

              {step === 1 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="bridal-full-name"
                    label="Full Name"
                    required
                    error={errors.fullName}
                    className="sm:col-span-2"
                  >
                    <input
                      id="bridal-full-name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="e.g., Ananya Sharma"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "bridal-full-name-error" : undefined}
                      className={cn(
                        bookingInputClass,
                        errors.fullName && bookingInputErrorClass
                      )}
                    />
                  </FormField>

                  <FormField
                    id="bridal-phone"
                    label="Mobile Number"
                    required
                    hint="10-digit Indian mobile number (with or without +91)."
                    error={errors.phone}
                  >
                    <input
                      id="bridal-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={18}
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="e.g., 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "bridal-phone-error" : "bridal-phone-hint"
                      }
                      className={cn(
                        bookingInputClass,
                        errors.phone && bookingInputErrorClass
                      )}
                    />
                  </FormField>

                  <FormField
                    id="bridal-email"
                    label="Email Address"
                    error={errors.email}
                  >
                    <input
                      id="bridal-email"
                      type="email"
                      autoComplete="email"
                      maxLength={120}
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "bridal-email-error" : undefined}
                      className={cn(
                        bookingInputClass,
                        errors.email && bookingInputErrorClass
                      )}
                    />
                  </FormField>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="bridal-event-date"
                    label="Wedding / Event Date"
                    required
                    error={errors.eventDate}
                  >
                    <input
                      id="bridal-event-date"
                      type="date"
                      min={todayIst}
                      value={form.eventDate}
                      onChange={(e) => updateField("eventDate", e.target.value)}
                      aria-invalid={Boolean(errors.eventDate)}
                      aria-describedby={
                        errors.eventDate ? "bridal-event-date-error" : undefined
                      }
                      className={cn(
                        bookingInputClass,
                        errors.eventDate && bookingInputErrorClass
                      )}
                    />
                  </FormField>

                  <FormField
                    id="bridal-event-type"
                    label="Event Type"
                    required
                    error={errors.eventType}
                  >
                    <select
                      id="bridal-event-type"
                      value={form.eventType}
                      onChange={(e) => updateField("eventType", e.target.value)}
                      className={cn(
                        bookingInputClass,
                        errors.eventType && bookingInputErrorClass
                      )}
                    >
                      {BRIDAL_EVENT_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField
                    id="bridal-event-location"
                    label="Locality / Area"
                    required
                    hint="e.g., Lanka, Sigra, Bhelupur, Cantt, or venue neighborhood"
                    error={errors.eventLocation}
                  >
                    <input
                      id="bridal-event-location"
                      type="text"
                      list="varanasi-localities"
                      maxLength={160}
                      value={form.eventLocation}
                      onChange={(e) =>
                        updateField("eventLocation", e.target.value)
                      }
                      placeholder="Select or type locality"
                      aria-invalid={Boolean(errors.eventLocation)}
                      className={cn(
                        bookingInputClass,
                        errors.eventLocation && bookingInputErrorClass
                      )}
                    />
                    <datalist id="varanasi-localities">
                      {locationBlueprints.map((loc) => (
                        <option key={loc.slug} value={loc.name} />
                      ))}
                    </datalist>
                  </FormField>

                  <FormField
                    id="bridal-city"
                    label="City"
                    required
                    error={errors.city}
                  >
                    <input
                      id="bridal-city"
                      type="text"
                      maxLength={80}
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      placeholder="Varanasi"
                      aria-invalid={Boolean(errors.city)}
                      className={cn(
                        bookingInputClass,
                        errors.city && bookingInputErrorClass
                      )}
                    />
                  </FormField>

                  <FormField
                    id="bridal-venue"
                    label="Venue Name"
                    className="sm:col-span-2"
                    error={errors.venue}
                  >
                    <input
                      id="bridal-venue"
                      type="text"
                      maxLength={160}
                      value={form.venue}
                      onChange={(e) => updateField("venue", e.target.value)}
                      placeholder="Hotel, banquet hall, or home residence name"
                      className={bookingInputClass}
                    />
                  </FormField>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      id="bridal-style"
                      label="Bridal Mehndi Style"
                      required
                      error={errors.bridalStyle}
                    >
                      <select
                        id="bridal-style"
                        value={form.bridalStyle}
                        onChange={(e) =>
                          updateField("bridalStyle", e.target.value)
                        }
                        className={cn(
                          bookingInputClass,
                          errors.bridalStyle && bookingInputErrorClass
                        )}
                      >
                        {BRIDAL_STYLES.map((style) => (
                          <option key={style} value={style}>
                            {style}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField
                      id="bridal-preferred-design"
                      label="Preferred Design / Motif"
                      error={errors.preferredDesign}
                    >
                      <input
                        id="bridal-preferred-design"
                        type="text"
                        maxLength={160}
                        value={form.preferredDesign}
                        onChange={(e) =>
                          updateField("preferredDesign", e.target.value)
                        }
                        placeholder="e.g., Lotus, baraat, initials, portrait-inspired"
                        className={bookingInputClass}
                      />
                    </FormField>
                  </div>

                  <fieldset>
                    <legend className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-maroon-900">
                      Hand Coverage <span className="text-maroon-700">*</span>
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {HAND_COVERAGE_OPTIONS.map((opt) => {
                        const checked = form.handCoverage === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={cn(
                              "flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-[13px]",
                              checked
                                ? "border-maroon-800 bg-maroon-800 text-ivory-50 shadow-xs"
                                : "border-gold-500/45 bg-ivory-50 text-ink-900 hover:bg-gold-100/60"
                            )}
                          >
                            <input
                              type="radio"
                              name="handCoverage"
                              value={opt.value}
                              checked={checked}
                              onChange={() =>
                                updateField(
                                  "handCoverage",
                                  opt.value as HandCoverageValue
                                )
                              }
                              className="sr-only"
                            />
                            <span
                              className={cn(
                                "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                                checked
                                  ? "border-gold-300 bg-gold-300"
                                  : "border-gold-600/60"
                              )}
                            >
                              {checked ? (
                                <span className="h-1.5 w-1.5 rounded-full bg-maroon-950" />
                              ) : null}
                            </span>
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.handCoverage ? (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-maroon-800">
                        {errors.handCoverage}
                      </p>
                    ) : null}
                  </fieldset>

                  <fieldset>
                    <legend className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-maroon-900">
                      Feet Mehndi Requirement{" "}
                      <span className="text-maroon-700">*</span>
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {FEET_MEHNDI_OPTIONS.map((opt) => {
                        const checked = form.feetMehndi === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={cn(
                              "flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-[13px]",
                              checked
                                ? "border-maroon-800 bg-maroon-800 text-ivory-50"
                                : "border-gold-500/45 bg-ivory-50 text-ink-900 hover:bg-gold-100/60"
                            )}
                          >
                            <input
                              type="radio"
                              name="feetMehndi"
                              value={opt.value}
                              checked={checked}
                              onChange={() =>
                                updateField(
                                  "feetMehndi",
                                  opt.value as FeetMehndiValue
                                )
                              }
                              className="sr-only"
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="rounded-2xl border border-gold-500/40 bg-ivory-50/90 p-4">
                    <label className="flex min-h-[36px] cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={form.additionalFamilyBookings}
                        onChange={(e) =>
                          updateField(
                            "additionalFamilyBookings",
                            e.target.checked
                          )
                        }
                        className="h-4.5 w-4.5 rounded border-gold-600 accent-maroon-800"
                      />
                      <span className="text-sm font-semibold text-maroon-900">
                        Also enquire for family / wedding guest mehndi
                      </span>
                    </label>

                    {form.additionalFamilyBookings ? (
                      <div className="mt-3.5 max-w-xs">
                        <FormField
                          id="bridal-guest-count"
                          label="Estimated Family Members"
                          required
                          error={errors.guestCount}
                        >
                          <input
                            id="bridal-guest-count"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={500}
                            value={form.guestCount}
                            onChange={(e) =>
                              updateField("guestCount", e.target.value)
                            }
                            placeholder="e.g., 6"
                            className={cn(
                              bookingInputClass,
                              errors.guestCount && bookingInputErrorClass
                            )}
                          />
                        </FormField>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="space-y-5">
                  <FormField
                    id="bridal-budget"
                    label="Budget Preference"
                    hint="Optional preference to help tailor recommendations — not a fixed studio quote."
                    error={errors.budgetRange}
                  >
                    <select
                      id="bridal-budget"
                      value={form.budgetRange}
                      onChange={(e) =>
                        updateField("budgetRange", e.target.value)
                      }
                      className={bookingInputClass}
                    >
                      {BUDGET_RANGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField
                    id="bridal-requirements"
                    label="Special Requirements or Timing Notes"
                    hint="Max 1,500 characters."
                    error={errors.requirements}
                  >
                    <textarea
                      id="bridal-requirements"
                      rows={4}
                      maxLength={1500}
                      value={form.requirements}
                      onChange={(e) =>
                        updateField("requirements", e.target.value)
                      }
                      placeholder="Preferred session timing, venue access details, or motifs you love..."
                      className={cn(
                        bookingInputClass,
                        "min-h-[112px] resize-y",
                        errors.requirements && bookingInputErrorClass
                      )}
                    />
                  </FormField>

                  <ReferenceImageUpload
                    file={referenceFile}
                    error={errors.referenceImage}
                    onChange={(selected, validationErr) => {
                      markStarted();
                      setReferenceFile(selected);
                      setErrors((prev) => {
                        const next = { ...prev };
                        if (validationErr) next.referenceImage = validationErr;
                        else delete next.referenceImage;
                        return next;
                      });
                    }}
                  />
                </div>
              ) : null}

              {step === 5 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-gold-500/35 bg-ivory-50 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          Customer Details
                        </h3>
                        <button
                          type="button"
                          onClick={() => jumpToStep(1)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-gold-700"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          Edit
                        </button>
                      </div>
                      <dl className="mt-2 space-y-1 text-sm text-ink-900">
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Name: </dt>
                          <dd className="inline">{form.fullName}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Mobile: </dt>
                          <dd className="inline">{form.phone}</dd>
                        </div>
                        {form.email ? (
                          <div className="break-words">
                            <dt className="inline font-semibold text-maroon-900">Email: </dt>
                            <dd className="inline">{form.email}</dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>

                    <div className="rounded-2xl border border-gold-500/35 bg-ivory-50 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          Event Details
                        </h3>
                        <button
                          type="button"
                          onClick={() => jumpToStep(2)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-gold-700"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          Edit
                        </button>
                      </div>
                      <dl className="mt-2 space-y-1 text-sm text-ink-900">
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Date: </dt>
                          <dd className="inline">{form.eventDate}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Event: </dt>
                          <dd className="inline">{form.eventType}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Location: </dt>
                          <dd className="inline">
                            {form.eventLocation}, {form.city}
                          </dd>
                        </div>
                        {form.venue ? (
                          <div>
                            <dt className="inline font-semibold text-maroon-900">Venue: </dt>
                            <dd className="inline">{form.venue}</dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>

                    <div className="rounded-2xl border border-gold-500/35 bg-ivory-50 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          Mehndi Requirements
                        </h3>
                        <button
                          type="button"
                          onClick={() => jumpToStep(3)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-gold-700"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          Edit
                        </button>
                      </div>
                      <dl className="mt-2 space-y-1 text-sm text-ink-900">
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Style: </dt>
                          <dd className="inline">{form.bridalStyle}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Hands: </dt>
                          <dd className="inline">{handCoverageLabel}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Feet: </dt>
                          <dd className="inline">{feetLabel}</dd>
                        </div>
                        {form.preferredDesign ? (
                          <div>
                            <dt className="inline font-semibold text-maroon-900">Motif: </dt>
                            <dd className="inline">{form.preferredDesign}</dd>
                          </div>
                        ) : null}
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Family: </dt>
                          <dd className="inline">
                            {form.additionalFamilyBookings
                              ? `Yes (${form.guestCount} members)`
                              : "Bridal only"}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-2xl border border-gold-500/35 bg-ivory-50 p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          Additional Info
                        </h3>
                        <button
                          type="button"
                          onClick={() => jumpToStep(4)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-maroon-800 hover:text-gold-700"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          Edit
                        </button>
                      </div>
                      <dl className="mt-2 space-y-1 text-sm text-ink-900">
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Budget: </dt>
                          <dd className="inline">{form.budgetRange}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-maroon-900">Reference Image: </dt>
                          <dd className="inline">
                            {referenceFile ? referenceFile.name : "None attached"}
                          </dd>
                        </div>
                        {form.requirements ? (
                          <div className="pt-1 text-xs leading-relaxed text-ink-700">
                            {form.requirements}
                          </div>
                        ) : null}
                      </dl>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gold-500/45 bg-ivory-50 p-4 text-xs leading-relaxed text-ink-900 sm:text-sm">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => updateField("consent", e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 rounded border-gold-600 accent-maroon-800"
                    />
                    <span>
                      I understand this submission is a{" "}
                      <strong className="text-maroon-900">booking enquiry</strong>{" "}
                      and does not reserve or confirm my date until the studio
                      responds directly. I consent to being contacted regarding
                      this enquiry.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p role="alert" className="text-xs font-medium text-maroon-800">
                      {errors.consent}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Status / Error Banner */}
          <div aria-live="polite" className="mt-5">
            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-maroon-700/45 bg-[#fff2f2] px-4 py-3 text-xs font-medium text-maroon-900 sm:text-sm"
              >
                {submitError}
              </div>
            ) : null}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gold-500/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                disabled={submitting}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-500/65 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 transition-colors hover:bg-gold-100 disabled:opacity-60"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <WhatsAppBookingButton
                serviceLabel="Bridal Mehndi"
                sourceLocation="bridal_form_footer"
                buttonText="Prefer WhatsApp?"
                variant="ivory-gold"
                message={buildBridalWhatsAppMessage({
                  eventDate: form.eventDate || undefined,
                  style: form.bridalStyle,
                  location: form.eventLocation || undefined,
                })}
              />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="maroon-pill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-8 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(63,11,23,0.48)] transition-transform hover:-translate-y-0.5"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="maroon-pill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-8 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(63,11,23,0.48)] transition-transform hover:-translate-y-0.5 disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Bridal Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
