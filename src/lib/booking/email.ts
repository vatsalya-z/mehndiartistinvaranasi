import { escapeHtml } from "./security";
import type { StoredEnquiryRecord } from "./types";

export interface EmailDispatchResult {
  status: "sent" | "unconfigured" | "failed";
}

function formatEnquiryTypeLabel(type: StoredEnquiryRecord["enquiryType"]): string {
  switch (type) {
    case "bridal":
      return "Bridal Mehndi Booking Enquiry";
    case "wedding_group":
      return "Wedding & Group Mehndi Enquiry";
    default:
      return "General Contact Enquiry";
  }
}

/**
 * Optional transactional email notification adapter powered by Resend REST API.
 * Never fabricates email addresses or fails hard when credentials are absent.
 */
export async function sendEnquiryNotificationEmails(
  record: StoredEnquiryRecord
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.BOOKING_FROM_EMAIL?.trim();
  const notifyEmail = process.env.BOOKING_NOTIFICATION_EMAIL?.trim();

  if (!apiKey || !fromEmail || !notifyEmail) {
    return { status: "unconfigured" };
  }

  const typeLabel = formatEnquiryTypeLabel(record.enquiryType);
  const rows: Array<[string, string]> = [
    ["Enquiry Reference", record.referenceCode],
    ["Enquiry Type", typeLabel],
    ["Customer Name", record.customerName],
    ["Contact Number", record.phone],
    ["Email", record.email ?? "Not provided"],
    ["Requested Service(s)", record.serviceRequired],
    ["Event Date", record.eventDate ?? "Not specified"],
    ["Event Location", record.eventLocation ?? "Not specified"],
    ["City", record.city],
    ["Venue", record.venue ?? "Not specified"],
    ["Guest / Family Count", record.guestCount ? String(record.guestCount) : "Not specified"],
    ["Budget Preference", record.budgetRange ?? "Not specified"],
    ["Reference Image", record.referenceImagePath ? "Attached privately in storage" : "None"],
    ["Additional Requirements", record.requirements ?? "None"],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;border-bottom:1px solid #ead8bd;font-weight:600;color:#651421;">${escapeHtml(label)}</td><td style="padding:6px 12px;border-bottom:1px solid #ead8bd;color:#33231e;">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  const textBody = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  try {
    const businessRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyEmail],
        subject: `[${record.referenceCode}] New ${typeLabel}`,
        text: textBody,
        html: `<div style="font-family:Arial,sans-serif;background:#fff7eb;padding:24px;color:#33231e;"><h2 style="color:#651421;margin:0 0 12px;">New ${escapeHtml(typeLabel)}</h2><table style="border-collapse:collapse;width:100%;max-width:600px;background:#ffffff;border:1px solid #c49a55;">${htmlRows}</table><p style="margin-top:16px;font-size:12px;color:#806c60;">Received via mehndiartistinvaranasi.co.in. This enquiry awaits manual availability confirmation.</p></div>`,
      }),
    });

    if (!businessRes.ok) {
      return { status: "failed" };
    }

    // Optional polite customer acknowledgement email (never confirms availability automatically)
    if (
      record.email &&
      process.env.BOOKING_SEND_CUSTOMER_CONFIRMATION === "true"
    ) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [record.email],
          subject: `Enquiry Received (${record.referenceCode}) — Mehndi Artist in Varanasi`,
          text: [
            `Namaste ${record.customerName},`,
            "",
            "Thank you for your enquiry with Mehndi Artist in Varanasi.",
            `Reference ID: ${record.referenceCode}`,
            `Requested Service: ${record.serviceRequired}`,
            `Preferred Event Date: ${record.eventDate ?? "To be discussed"}`,
            "",
            "Please note that this email confirms receipt of your enquiry only — your date is not yet reserved. The team will reach out to discuss your requirements and booking availability.",
          ].join("\n"),
          html: `<div style="font-family:Arial,sans-serif;background:#fff7eb;padding:24px;color:#33231e;"><h2 style="color:#651421;margin:0 0 12px;">Thank You for Your Enquiry!</h2><p>Namaste ${escapeHtml(record.customerName)},</p><p>Your enquiry has been received. Please save your reference ID: <strong>${escapeHtml(record.referenceCode)}</strong>.</p><p>Please note that this is an enquiry acknowledgement and does not reserve or confirm your event date. The team will contact you to discuss your requirements and booking availability.</p></div>`,
        }),
      }).catch(() => undefined);
    }

    return { status: "sent" };
  } catch {
    return { status: "failed" };
  }
}
