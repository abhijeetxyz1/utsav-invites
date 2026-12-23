import { z } from "zod";

export const TEMPLATE_IDS = [
  "royal-maroon",
  "floral-pastel",
  "modern-minimal",
  "rajasthani-palace",
  "beach-destination",
  "midnight-sangeet",
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export type InvitationStatus = "draft" | "published" | "unpublished";
export type InvitationLanguage = "en" | "hi" | "hinglish";
export type IntroStyle = "curtain" | "envelope" | "minimal";
export type RsvpStatus = "yes" | "no" | "maybe";

export interface SectionVisibility {
  cover: boolean;
  blessings: boolean;
  events: boolean;
  couple: boolean;
  gallery: boolean;
  rsvp: boolean;
  thingsToKnow: boolean;
  countdown: boolean;
  music: boolean;
  footer: boolean;
}

export interface PersonProfile {
  firstName: string;
  fullName: string;
  bio: string;
  photoUrl: string;
  instagram?: string;
}

export interface CoupleInfo {
  order: "groom-first" | "bride-first";
  heroSubtitle: string;
  loveNote: string;
  groom: PersonProfile;
  bride: PersonProfile;
}

export interface ParentsInfo {
  label: string;
  father: string;
  mother: string;
  grandparents?: string;
}

export interface FamiliesInfo {
  invocationText: string;
  invocationEnabled: boolean;
  blessingLine: string;
  groomParents: ParentsInfo;
  brideParents: ParentsInfo;
  hostLine: string;
  inviteMessage: string;
}

export interface StayRecommendation {
  name: string;
  note: string;
  mapLink?: string;
}

export interface CustomInfoCard {
  id: string;
  title: string;
  body: string;
}

export interface ExtrasInfo {
  hashtag: string;
  weatherNote: string;
  stayRecommendations: StayRecommendation[];
  parkingNote: string;
  dressCodeSummary: string;
  giftNote?: string;
  customCards: CustomInfoCard[];
}

export interface InvitationSettings {
  introStyle: IntroStyle;
  sectionVisibility: SectionVisibility;
}

export interface WeddingEvent {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  dayLabel: string;
  timeLabel: string;
  venue: string;
  address?: string;
  mapLink?: string;
  lat?: number | null;
  lng?: number | null;
  dressCode?: string;
  description?: string;
  sortOrder: number;
}

export interface GalleryImage {
  id: string;
  imageUrl: string;
  caption?: string;
  altText: string;
  sortOrder: number;
}

export interface RsvpRecord {
  id: string;
  invitationId: string;
  guestName: string;
  phone?: string;
  attending: RsvpStatus;
  guestCount: number;
  eventsAttending: string[];
  dietaryNote?: string;
  message?: string;
  guestSlug?: string;
  createdAt: string;
}

export interface InvitationViewRecord {
  id: string;
  invitationId: string;
  guestSlug?: string;
  deviceType: "mobile" | "tablet" | "desktop" | "unknown";
  referrer?: string;
  sessionHash?: string;
  viewedAt: string;
}

export interface InvitationData {
  id: string;
  userId: string;
  slug: string;
  title: string;
  templateId: TemplateId;
  status: InvitationStatus;
  language: InvitationLanguage;
  weddingDate: string; // ISO string
  coverImageUrl: string;
  ogDescription: string;
  musicUrl?: string;
  musicTitle?: string;
  rsvpPhone: string;
  rsvpMessageTemplate: string;
  couple: CoupleInfo;
  families: FamiliesInfo;
  events: WeddingEvent[];
  gallery: GalleryImage[];
  extras: ExtrasInfo;
  settings: InvitationSettings;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  stats?: {
    views: number;
    rsvps: number;
    attendingGuests: number;
  };
}

export interface DemoUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
}

export const sectionVisibilitySchema = z.object({
  cover: z.boolean().default(true),
  blessings: z.boolean().default(true),
  events: z.boolean().default(true),
  couple: z.boolean().default(true),
  gallery: z.boolean().default(true),
  rsvp: z.boolean().default(true),
  thingsToKnow: z.boolean().default(true),
  countdown: z.boolean().default(true),
  music: z.boolean().default(true),
  footer: z.boolean().default(true),
});

export const eventSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1, "Event name is required").max(80),
  date: z.string().min(4),
  dayLabel: z.string().max(40).default(""),
  timeLabel: z.string().min(1, "Time is required").max(80),
  venue: z.string().min(1, "Venue is required").max(120),
  address: z.string().max(200).optional().default(""),
  mapLink: z.string().max(500).optional().default(""),
  lat: z.number().nullable().optional(),
  lng: z.number().nullable().optional(),
  dressCode: z.string().max(120).optional().default(""),
  description: z.string().max(400).optional().default(""),
  sortOrder: z.number().int().min(0),
});

export const galleryImageSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().min(1),
  caption: z.string().max(140).optional().default(""),
  altText: z.string().max(160).default("Wedding photo"),
  sortOrder: z.number().int().min(0),
});

export const invitationPatchSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(120).optional(),
  slug: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers, and hyphens")
    .optional(),
  templateId: z.enum(TEMPLATE_IDS).optional(),
  status: z.enum(["draft", "published", "unpublished"]).optional(),
  language: z.enum(["en", "hi", "hinglish"]).optional(),
  weddingDate: z.string().optional(),
  coverImageUrl: z.string().optional(),
  ogDescription: z.string().max(300).optional(),
  musicUrl: z.string().optional(),
  musicTitle: z.string().max(100).optional(),
  rsvpPhone: z.string().max(30).optional(),
  rsvpMessageTemplate: z.string().max(400).optional(),
  couple: z
    .object({
      order: z.enum(["groom-first", "bride-first"]),
      heroSubtitle: z.string().max(120),
      loveNote: z.string().max(600),
      groom: z.object({
        firstName: z.string().min(1).max(60),
        fullName: z.string().max(100),
        bio: z.string().max(400),
        photoUrl: z.string(),
        instagram: z.string().max(60).optional(),
      }),
      bride: z.object({
        firstName: z.string().min(1).max(60),
        fullName: z.string().max(100),
        bio: z.string().max(400),
        photoUrl: z.string(),
        instagram: z.string().max(60).optional(),
      }),
    })
    .optional(),
  families: z
    .object({
      invocationText: z.string().max(100),
      invocationEnabled: z.boolean(),
      blessingLine: z.string().max(240),
      groomParents: z.object({
        label: z.string().max(40),
        father: z.string().max(100),
        mother: z.string().max(100),
        grandparents: z.string().max(180).optional(),
      }),
      brideParents: z.object({
        label: z.string().max(40),
        father: z.string().max(100),
        mother: z.string().max(100),
        grandparents: z.string().max(180).optional(),
      }),
      hostLine: z.string().max(160),
      inviteMessage: z.string().max(320),
    })
    .optional(),
  events: z.array(eventSchema).optional(),
  gallery: z.array(galleryImageSchema).optional(),
  extras: z
    .object({
      hashtag: z.string().max(80),
      weatherNote: z.string().max(300),
      stayRecommendations: z.array(
        z.object({
          name: z.string().max(120),
          note: z.string().max(240),
          mapLink: z.string().max(400).optional(),
        })
      ),
      parkingNote: z.string().max(300),
      dressCodeSummary: z.string().max(300),
      giftNote: z.string().max(300).optional(),
      customCards: z.array(
        z.object({
          id: z.string(),
          title: z.string().max(80),
          body: z.string().max(360),
        })
      ),
    })
    .optional(),
  settings: z
    .object({
      introStyle: z.enum(["curtain", "envelope", "minimal"]),
      sectionVisibility: sectionVisibilitySchema,
    })
    .optional(),
});

export const rsvpCreateSchema = z.object({
  guestName: z.string().trim().min(1, "Please enter your name").max(120),
  phone: z.string().trim().max(30).optional().default(""),
  attending: z.enum(["yes", "no", "maybe"]),
  guestCount: z.coerce.number().int().min(1).max(20).default(1),
  eventsAttending: z.array(z.string()).default([]),
  dietaryNote: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().max(400).optional().default(""),
  guestSlug: z.string().trim().max(120).optional(),
});

export const DEFAULT_SECTION_VISIBILITY: SectionVisibility = {
  cover: true,
  blessings: true,
  events: true,
  couple: true,
  gallery: true,
  rsvp: true,
  thingsToKnow: true,
  countdown: true,
  music: true,
  footer: true,
};
