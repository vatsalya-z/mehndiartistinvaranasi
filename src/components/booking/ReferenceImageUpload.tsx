"use client";

import { ImagePlus, ShieldCheck, Trash2 } from "lucide-react";
import { useEffect, useId, useMemo, useRef } from "react";
import { validateReferenceFileMeta } from "@/lib/booking/validation";

interface ReferenceImageUploadProps {
  file: File | null;
  error?: string;
  onChange: (file: File | null, validationError?: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ReferenceImageUpload({
  file,
  error,
  onChange,
}: ReferenceImageUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const previewUrl = useMemo(() => {
    if (!file) return null;
    if (typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
      return null;
    }
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelected = (selected: File | null) => {
    if (!selected) {
      onChange(null);
      return;
    }
    const check = validateReferenceFileMeta({
      name: selected.name,
      type: selected.type,
      size: selected.size,
    });
    if (!check.valid) {
      if (inputRef.current) inputRef.current.value = "";
      onChange(null, check.error);
      return;
    }
    onChange(selected);
  };

  return (
    <div className="min-w-0">
      <label
        htmlFor={inputId}
        className="block text-[11.5px] font-semibold uppercase tracking-[0.12em] text-maroon-900"
      >
        Design Reference Image
        <span className="ml-1.5 text-[10px] font-medium normal-case tracking-normal text-ink-500">
          (optional)
        </span>
      </label>

      {!file ? (
        <label
          htmlFor={inputId}
          className="mt-1.5 flex min-h-[116px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold-500/50 bg-ivory-50/85 px-5 py-6 text-center transition-colors hover:border-maroon-700 hover:bg-ivory-100/70 focus-within:ring-2 focus-within:ring-gold-500/50"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/45 bg-ivory-100 text-maroon-800">
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mt-2.5 text-sm font-semibold text-maroon-900">
            Tap or click to attach an inspiration image
          </span>
          <span className="mt-1 text-xs text-ink-600">
            JPG, JPEG, PNG, or WebP &middot; Max 5 MB &middot; Uploaded only on submit
          </span>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            className="sr-only"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : `${inputId}-privacy`}
            onChange={(e) => handleSelected(e.target.files?.[0] ?? null)}
          />
        </label>
      ) : (
        <div className="mt-1.5 flex items-center gap-4 rounded-2xl border border-gold-500/50 bg-ivory-50 p-3.5 shadow-xs">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Selected mehndi reference preview"
              className="h-16 w-16 shrink-0 rounded-xl border border-gold-500/40 object-cover"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-maroon-900">
              {file.name}
            </p>
            <p className="mt-0.5 text-xs text-ink-600">
              {formatBytes(file.size)} &middot; Ready to upload on submission
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (inputRef.current) inputRef.current.value = "";
              onChange(null);
            }}
            aria-label="Remove reference image"
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border border-gold-500/45 bg-ivory-100 text-maroon-800 transition-colors hover:bg-maroon-800 hover:text-ivory-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-maroon-800"
        >
          {error}
        </p>
      ) : (
        <p
          id={`${inputId}-privacy`}
          className="mt-2 flex items-start gap-1.5 text-xs text-ink-600"
        >
          <ShieldCheck
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700"
            aria-hidden="true"
          />
          <span>
            Reference images are stored privately solely for discussing your
            enquiry and are never published or indexed.
          </span>
        </p>
      )}
    </div>
  );
}
