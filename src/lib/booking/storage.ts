import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { StoredEnquiryRecord } from "./types";

export interface ReferenceImageUploadData {
  bytes: Uint8Array;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  extension: "jpg" | "png" | "webp";
}

export interface SaveLeadResult {
  storageMode: "supabase" | "local_private";
  referenceImagePath: string | null;
}

function getSupabaseConfig(): {
  url: string;
  serviceRoleKey: string;
  bucket: string;
} | null {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  const bucket =
    process.env.SUPABASE_STORAGE_BUCKET?.trim() || "enquiry-references";
  return { url, serviceRoleKey, bucket };
}

/**
 * Persists a validated enquiry lead and optional private reference image.
 *
 * Production: Uses Supabase Postgres (RLS forced, service-role only) and a
 * private Storage bucket (`public: false`).
 *
 * Local dev / test fallback (when Supabase env vars are not configured):
 * Writes to gitignored `.data/leads/` and `.data/uploads/` strictly OUTSIDE
 * `public/` so customer enquiries and uploads are never publicly served.
 */
export async function saveEnquiryLead(
  record: StoredEnquiryRecord,
  referenceImage?: ReferenceImageUploadData
): Promise<SaveLeadResult> {
  const supabase = getSupabaseConfig();
  const now = new Date();
  const yyyy = String(now.getUTCFullYear());
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const imageObjectPath = referenceImage
    ? `${yyyy}/${mm}/${crypto.randomUUID()}.${referenceImage.extension}`
    : null;

  if (supabase) {
    if (referenceImage && imageObjectPath) {
      const uploadRes = await fetch(
        `${supabase.url}/storage/v1/object/${encodeURIComponent(supabase.bucket)}/${imageObjectPath}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${supabase.serviceRoleKey}`,
            apikey: supabase.serviceRoleKey,
            "Content-Type": referenceImage.mimeType,
            "x-upsert": "false",
          },
          body: Buffer.from(referenceImage.bytes),
        }
      );

      if (!uploadRes.ok) {
        throw new Error(`Supabase storage upload failed (${uploadRes.status})`);
      }
    }

    const row = {
      reference_code: record.referenceCode,
      customer_name: record.customerName,
      phone: record.phone,
      email: record.email,
      enquiry_type: record.enquiryType,
      service_required: record.serviceRequired,
      event_date: record.eventDate,
      event_location: record.eventLocation,
      city: record.city,
      venue: record.venue,
      guest_count: record.guestCount,
      budget_range: record.budgetRange,
      requirements: record.requirements,
      bridal_details: record.bridalDetails,
      reference_image_path: imageObjectPath,
      consent_status: record.consentStatus,
      status: record.status,
      created_at: record.createdAt,
    };

    const insertRes = await fetch(`${supabase.url}/rest/v1/enquiries`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${supabase.serviceRoleKey}`,
        apikey: supabase.serviceRoleKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });

    if (!insertRes.ok) {
      throw new Error(`Supabase insert failed (${insertRes.status})`);
    }

    return {
      storageMode: "supabase",
      referenceImagePath: imageObjectPath,
    };
  }

  // Private server-only local fallback (outside public/, listed in .gitignore)
  const dataRoot = path.join(process.cwd(), ".data");
  const leadsDir = path.join(dataRoot, "leads");
  const uploadsDir = path.join(dataRoot, "uploads");

  await fs.mkdir(leadsDir, { recursive: true });
  if (referenceImage && imageObjectPath) {
    const fileName = path.basename(imageObjectPath);
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(
      path.join(uploadsDir, fileName),
      Buffer.from(referenceImage.bytes)
    );
  }

  const finalRecord: StoredEnquiryRecord = {
    ...record,
    referenceImagePath: imageObjectPath,
  };

  await fs.writeFile(
    path.join(leadsDir, `${record.referenceCode}.json`),
    JSON.stringify(finalRecord, null, 2),
    "utf8"
  );

  return {
    storageMode: "local_private",
    referenceImagePath: imageObjectPath,
  };
}
