import { businessContact } from "@/config/site";

export function getVerifiedWhatsAppDigits(): string {
  if (!businessContact.whatsapp.verified || !businessContact.whatsapp.value) {
    return "";
  }
  return businessContact.whatsapp.value.replace(/\D/g, "");
}

export function buildWhatsAppClickToChatUrl(message: string): string | null {
  const digits = getVerifiedWhatsAppDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildBridalWhatsAppMessage(params?: {
  eventDate?: string;
  style?: string;
  location?: string;
}): string {
  const dateSegment = params?.eventDate
    ? ` My event date is ${params.eventDate}.`
    : "";
  const styleSegment = params?.style
    ? ` Preferred style: ${params.style}.`
    : "";
  const locationSegment = params?.location
    ? ` Location: ${params.location}.`
    : "";
  return `Hello, I would like to enquire about bridal mehndi services in Varanasi.${dateSegment}${styleSegment}${locationSegment} Please share the booking details and availability.`;
}

export function buildWeddingGroupWhatsAppMessage(params?: {
  eventDate?: string;
  guestCount?: string;
  eventType?: string;
}): string {
  const parts = [
    "Hello, I would like to enquire about wedding / group mehndi services in Varanasi.",
  ];
  if (params?.eventType) parts.push(`Event type: ${params.eventType}.`);
  if (params?.eventDate) parts.push(`Event date: ${params.eventDate}.`);
  if (params?.guestCount) parts.push(`Estimated guests: ${params.guestCount}.`);
  parts.push("Please share booking details and availability.");
  return parts.join(" ");
}

export function buildContactWhatsAppMessage(params?: {
  service?: string;
  area?: string;
  eventDate?: string;
}): string {
  const serviceText = params?.service ? `${params.service.toLowerCase()} ` : "";
  const areaText = params?.area ? ` near ${params.area}` : "";
  const dateText = params?.eventDate ? ` for ${params.eventDate}` : "";
  return `Hello, I would like to enquire about ${serviceText}mehndi services in Varanasi${areaText}${dateText}. Please share the booking details.`;
}

export function buildThankYouWhatsAppMessage(referenceCode: string): string {
  return `Hello, I have just submitted a mehndi booking enquiry on your website (Reference ID: ${referenceCode}). Please let me know when we can discuss availability and details.`;
}
