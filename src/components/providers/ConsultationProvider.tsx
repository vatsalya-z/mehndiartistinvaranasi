"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { ConsultationModal } from "@/components/ui/ConsultationModal";

interface ConsultationContextValue {
  openConsultation: (contextLabel?: string, prefilledMessage?: string) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function useConsultation(): ConsultationContextValue {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultation must be used inside ConsultationProvider");
  }
  return ctx;
}

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [contextLabel, setContextLabel] = useState<string>("Bridal Mehndi Enquiry");
  const [prefilledMessage, setPrefilledMessage] = useState<string | null>(null);

  const openConsultation = useCallback((label?: string, message?: string) => {
    setContextLabel(label ?? "Bridal Mehndi Enquiry");
    setPrefilledMessage(message ?? null);
    setOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <ConsultationContext.Provider value={{ openConsultation, closeConsultation }}>
      {children}
      <ConsultationModal
        open={open}
        contextLabel={contextLabel}
        prefilledMessage={prefilledMessage}
        onClose={closeConsultation}
      />
    </ConsultationContext.Provider>
  );
}
