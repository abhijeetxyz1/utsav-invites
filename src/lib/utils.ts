import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { InvitationData, WeddingEvent } from "./schema";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  const normalized = input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  return normalized || "wedding-invite";
}

export function formatGuestGreeting(guestParam?: string | null): string | null {
  if (!guestParam) return null;
  const cleaned = decodeURIComponent(guestParam)
    .replace(/[-_+]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);
  if (!cleaned) return null;
  return cleaned
    .split(" ")
    .map((word) => (word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word))
    .join(" ");
}

export function formatDisplayDate(isoOrDate: string, locale = "en-IN"): string {
  const d = new Date(isoOrDate.includes("T") ? isoOrDate : `${isoOrDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDayName(isoOrDate: string): string {
  const d = new Date(isoOrDate.includes("T") ? isoOrDate : `${isoOrDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", { weekday: "long" }).format(d);
}

export function formatShortDate(isoOrDate: string): string {
  const d = new Date(isoOrDate.includes("T") ? isoOrDate : `${isoOrDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function buildMapsUrl(event: Pick<WeddingEvent, "mapLink" | "lat" | "lng" | "venue" | "address">): string {
  if (event.mapLink && /^https?:\/\//i.test(event.mapLink.trim())) {
    return event.mapLink.trim();
  }
  if (typeof event.lat === "number" && typeof event.lng === "number" && Number.isFinite(event.lat) && Number.isFinite(event.lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${event.lat},${event.lng}`;
  }
  const query = [event.venue, event.address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function normalizePhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildWhatsAppRsvpUrl(
  invitation: Pick<InvitationData, "rsvpPhone" | "rsvpMessageTemplate" | "title">,
  guestName?: string | null,
  customMessage?: string
): string {
  const safeGuest = guestName?.trim() || "your guest";
  const template =
    customMessage ||
    invitation.rsvpMessageTemplate ||
    `Hi, I'm {guest} and I'll be attending ${invitation.title}!`;
  const message = template.replace(/\{guest\}/gi, safeGuest);
  const phone = normalizePhoneForWhatsApp(invitation.rsvpPhone || "");
  if (phone) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppShareUrl(url: string, title: string): string {
  const text = `You're warmly invited! Open ${title}: ${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function getAppBaseUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function isSupabaseConfigured(): boolean {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return false;
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-ref")
  );
}

/** Escape a cell safely for CSV export (guards against spreadsheet formula injection) */
export function csvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function createId(prefix = "id"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
}

export function getCoupleHeadline(couple: InvitationData["couple"]): {
  first: string;
  second: string;
  connector: string;
} {
  const first = couple.order === "bride-first" ? couple.bride.firstName : couple.groom.firstName;
  const second = couple.order === "bride-first" ? couple.groom.firstName : couple.bride.firstName;
  return { first, second, connector: "weds" };
}
