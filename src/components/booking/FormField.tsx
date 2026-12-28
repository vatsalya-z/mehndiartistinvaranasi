"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const bookingInputClass =
  "mt-1.5 min-h-[46px] w-full rounded-xl border border-gold-500/45 bg-ivory-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/75 transition-colors focus:border-maroon-800 focus:outline-none focus:ring-2 focus:ring-gold-500/45";

export const bookingInputErrorClass =
  "border-maroon-700 bg-[#fff5f5] focus:border-maroon-800 focus:ring-maroon-600/30";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <label
        htmlFor={id}
        className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-maroon-900"
      >
        {label}
        {required ? (
          <span className="ml-1 text-maroon-700" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-[10px] font-medium normal-case tracking-normal text-ink-500">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-600">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-maroon-800"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
