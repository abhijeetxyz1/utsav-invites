import type {
  GalleryImage,
  InvitationData,
  InvitationViewRecord,
  RsvpRecord,
  TemplateId,
  WeddingEvent,
} from "../schema";
import { DEFAULT_SECTION_VISIBILITY } from "../schema";
import { createSupabaseServerClient } from "../supabase/server";
import { createId, isSupabaseConfigured, slugify } from "../utils";
import { mutateLocalDb, readLocalDb } from "./local-store";
import { createStarterInvitation } from "./seed";

function mapSupabaseInvitation(
  row: Record<string, unknown>,
  events: Record<string, unknown>[],
  gallery: Record<string, unknown>[],
  stats?: { views: number; rsvps: number; attendingGuests: number }
): InvitationData {
  const settingsRaw = (row.settings as Record<string, unknown>) || {};
  const visRaw = (settingsRaw.sectionVisibility as Record<string, boolean>) || {};

  return {
    id: String(row.id),
    userId: String(row.user_id),
    slug: String(row.slug),
    title: String(row.title),
    templateId: (String(row.template_id || "royal-maroon") as TemplateId),
    status: (String(row.status || "draft") as InvitationData["status"]),
    language: (String(row.language || "en") as InvitationData["language"]),
    weddingDate: String(row.wedding_date || new Date().toISOString()),
    coverImageUrl: String(row.cover_image_url || "/images/hero-couple.png"),
    ogDescription: String(row.og_description || ""),
    musicUrl: row.music_url ? String(row.music_url) : undefined,
    musicTitle: row.music_title ? String(row.music_title) : undefined,
    rsvpPhone: String(row.rsvp_phone || ""),
    rsvpMessageTemplate: String(row.rsvp_message_template || ""),
    couple: row.couple as InvitationData["couple"],
    families: row.families as InvitationData["families"],
    extras: row.extras as InvitationData["extras"],
    settings: {
      introStyle: (String(settingsRaw.introStyle || "curtain") as InvitationData["settings"]["introStyle"]),
      sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY, ...visRaw },
    },
    events: events
      .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
      .map((e) => ({
        id: String(e.id),
        name: String(e.name),
        date: String(e.event_date),
        dayLabel: String(e.day_label || ""),
        timeLabel: String(e.time_label || ""),
        venue: String(e.venue || ""),
        address: e.address ? String(e.address) : undefined,
        mapLink: e.map_link ? String(e.map_link) : undefined,
        lat: typeof e.lat === "number" ? e.lat : null,
        lng: typeof e.lng === "number" ? e.lng : null,
        dressCode: e.dress_code ? String(e.dress_code) : undefined,
        description: e.description ? String(e.description) : undefined,
        sortOrder: Number(e.sort_order ?? 0),
      })),
    gallery: gallery
      .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
      .map((g) => ({
        id: String(g.id),
        imageUrl: String(g.image_url),
        caption: g.caption ? String(g.caption) : "",
        altText: String(g.alt_text || "Wedding photo"),
        sortOrder: Number(g.sort_order ?? 0),
      })),
    publishedAt: row.published_at ? String(row.published_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    stats,
  };
}

function attachLocalStats(
  inv: InvitationData,
  rsvps: RsvpRecord[],
  views: InvitationViewRecord[]
): InvitationData {
  const invRsvps = rsvps.filter((r) => r.invitationId === inv.id);
  const invViews = views.filter((v) => v.invitationId === inv.id);
  const attendingGuests = invRsvps
    .filter((r) => r.attending === "yes")
    .reduce((sum, r) => sum + (Number(r.guestCount) || 1), 0);
  return {
    ...inv,
    stats: {
      views: invViews.length,
      rsvps: invRsvps.length,
      attendingGuests,
    },
  };
}

export async function listUserInvitations(userId: string): Promise<InvitationData[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];
    const { data: rows, error } = await supabase
      .from("invitations")
      .select("*, events(*), gallery_images(*)")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });
    if (error || !rows) return [];
    const results: InvitationData[] = [];
    for (const row of rows) {
      const [{ count: viewCount }, { data: rsvpRows }] = await Promise.all([
        supabase.from("invitation_views").select("*", { count: "exact", head: true }).eq("invitation_id", row.id),
        supabase.from("rsvps").select("attending, guest_count").eq("invitation_id", row.id),
      ]);
      const attendingGuests = (rsvpRows || [])
        .filter((r) => r.attending === "yes")
        .reduce((acc, r) => acc + (Number(r.guest_count) || 1), 0);
      results.push(
        mapSupabaseInvitation(
          row as Record<string, unknown>,
          ((row as Record<string, unknown>).events as Record<string, unknown>[]) || [],
          ((row as Record<string, unknown>).gallery_images as Record<string, unknown>[]) || [],
          { views: viewCount ?? 0, rsvps: rsvpRows?.length ?? 0, attendingGuests }
        )
      );
    }
    return results;
  }

  const db = await readLocalDb();
  return db.invitations
    .filter((inv) => inv.userId === userId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((inv) => attachLocalStats(inv, db.rsvps, db.views));
}

export async function getInvitationById(id: string, userId?: string): Promise<InvitationData | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    let query = supabase
      .from("invitations")
      .select("*, events(*), gallery_images(*)")
      .eq("id", id);
    if (userId) query = query.eq("user_id", userId);
    const { data, error } = await query.maybeSingle();
    if (error || !data) return null;
    const [{ count: viewCount }, { data: rsvpRows }] = await Promise.all([
      supabase.from("invitation_views").select("*", { count: "exact", head: true }).eq("invitation_id", id),
      supabase.from("rsvps").select("attending, guest_count").eq("invitation_id", id),
    ]);
    const attendingGuests = (rsvpRows || [])
      .filter((r) => r.attending === "yes")
      .reduce((acc, r) => acc + (Number(r.guest_count) || 1), 0);
    return mapSupabaseInvitation(
      data as Record<string, unknown>,
      ((data as Record<string, unknown>).events as Record<string, unknown>[]) || [],
      ((data as Record<string, unknown>).gallery_images as Record<string, unknown>[]) || [],
      { views: viewCount ?? 0, rsvps: rsvpRows?.length ?? 0, attendingGuests }
    );
  }

  const db = await readLocalDb();
  const inv = db.invitations.find((i) => i.id === id && (!userId || i.userId === userId));
  return inv ? attachLocalStats(inv, db.rsvps, db.views) : null;
}

export async function getPublicInvitationBySlug(
  slug: string,
  options?: { allowDraftForUserId?: string }
): Promise<InvitationData | null> {
  const normalized = slug.toLowerCase().trim();
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("invitations")
      .select("*, events(*), gallery_images(*)")
      .eq("slug", normalized)
      .maybeSingle();
    if (error || !data) return null;
    if (data.status !== "published" && data.user_id !== options?.allowDraftForUserId) {
      return null;
    }
    return mapSupabaseInvitation(
      data as Record<string, unknown>,
      ((data as Record<string, unknown>).events as Record<string, unknown>[]) || [],
      ((data as Record<string, unknown>).gallery_images as Record<string, unknown>[]) || []
    );
  }

  const db = await readLocalDb();
  const inv = db.invitations.find((i) => i.slug.toLowerCase() === normalized);
  if (!inv) return null;
  if (inv.status !== "published" && inv.userId !== options?.allowDraftForUserId) {
    return null;
  }
  return attachLocalStats(inv, db.rsvps, db.views);
}

export async function checkSlugAvailability(slug: string, excludeId?: string): Promise<boolean> {
  const normalized = slugify(slug);
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return false;
    const { data, error } = await supabase.rpc("check_slug_available", {
      candidate_slug: normalized,
      exclude_id: excludeId || null,
    });
    if (error) return false;
    return Boolean(data);
  }

  const db = await readLocalDb();
  return !db.invitations.some(
    (inv) => inv.slug.toLowerCase() === normalized && inv.id !== excludeId
  );
}

export async function ensureUniqueSlug(desired: string, excludeId?: string): Promise<string> {
  const base = slugify(desired);
  if (await checkSlugAvailability(base, excludeId)) return base;
  for (let i = 2; i < 99; i++) {
    const candidate = `${base}-${i}`;
    if (await checkSlugAvailability(candidate, excludeId)) return candidate;
  }
  return `${base}-${Date.now().toString(36).slice(-4)}`;
}

export async function createInvitation(params: {
  userId: string;
  templateId: TemplateId;
  title?: string;
}): Promise<InvitationData> {
  const id = createId("inv");
  const title = params.title?.trim() || "Aarav & Mira Invitation";
  const slug = await ensureUniqueSlug(title);
  const starter = createStarterInvitation({
    id,
    userId: params.userId,
    templateId: params.templateId,
    title,
    slug,
  });

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) throw new Error("Supabase unavailable");
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        id: starter.id,
        user_id: starter.userId,
        slug: starter.slug,
        title: starter.title,
        template_id: starter.templateId,
        status: "draft",
        language: starter.language,
        wedding_date: starter.weddingDate,
        cover_image_url: starter.coverImageUrl,
        og_description: starter.ogDescription,
        music_url: starter.musicUrl || null,
        music_title: starter.musicTitle || null,
        rsvp_phone: starter.rsvpPhone,
        rsvp_message_template: starter.rsvpMessageTemplate,
        couple: starter.couple,
        families: starter.families,
        extras: starter.extras,
        settings: starter.settings,
      })
      .select()
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to create invitation");

    if (starter.events.length) {
      await supabase.from("events").insert(
        starter.events.map((e, idx) => ({
          invitation_id: starter.id,
          name: e.name,
          event_date: e.date,
          day_label: e.dayLabel,
          time_label: e.timeLabel,
          venue: e.venue,
          address: e.address || null,
          map_link: e.mapLink || null,
          lat: e.lat ?? null,
          lng: e.lng ?? null,
          dress_code: e.dressCode || null,
          description: e.description || null,
          sort_order: idx,
        }))
      );
    }
    if (starter.gallery.length) {
      await supabase.from("gallery_images").insert(
        starter.gallery.map((g, idx) => ({
          invitation_id: starter.id,
          image_url: g.imageUrl,
          caption: g.caption || null,
          alt_text: g.altText,
          sort_order: idx,
        }))
      );
    }
    const created = await getInvitationById(starter.id, params.userId);
    if (!created) throw new Error("Failed to load created invitation");
    return created;
  }

  return mutateLocalDb((db) => {
    db.invitations.unshift(starter);
    return attachLocalStats(starter, db.rsvps, db.views);
  });
}

export async function updateInvitation(
  id: string,
  userId: string,
  patch: Partial<InvitationData>
): Promise<InvitationData | null> {
  if (patch.slug) {
    const available = await checkSlugAvailability(patch.slug, id);
    if (!available) {
      throw new Error("SLUG_TAKEN");
    }
  }

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const updatePayload: Record<string, unknown> = {};
    if (patch.title !== undefined) updatePayload.title = patch.title;
    if (patch.slug !== undefined) updatePayload.slug = slugify(patch.slug);
    if (patch.templateId !== undefined) updatePayload.template_id = patch.templateId;
    if (patch.status !== undefined) {
      updatePayload.status = patch.status;
      if (patch.status === "published") updatePayload.published_at = new Date().toISOString();
    }
    if (patch.language !== undefined) updatePayload.language = patch.language;
    if (patch.weddingDate !== undefined) updatePayload.wedding_date = patch.weddingDate;
    if (patch.coverImageUrl !== undefined) updatePayload.cover_image_url = patch.coverImageUrl;
    if (patch.ogDescription !== undefined) updatePayload.og_description = patch.ogDescription;
    if (patch.musicUrl !== undefined) updatePayload.music_url = patch.musicUrl || null;
    if (patch.musicTitle !== undefined) updatePayload.music_title = patch.musicTitle || null;
    if (patch.rsvpPhone !== undefined) updatePayload.rsvp_phone = patch.rsvpPhone;
    if (patch.rsvpMessageTemplate !== undefined) updatePayload.rsvp_message_template = patch.rsvpMessageTemplate;
    if (patch.couple !== undefined) updatePayload.couple = patch.couple;
    if (patch.families !== undefined) updatePayload.families = patch.families;
    if (patch.extras !== undefined) updatePayload.extras = patch.extras;
    if (patch.settings !== undefined) updatePayload.settings = patch.settings;

    if (Object.keys(updatePayload).length > 0) {
      const { error } = await supabase
        .from("invitations")
        .update(updatePayload)
        .eq("id", id)
        .eq("user_id", userId);
      if (error) throw new Error(error.message);
    }

    if (patch.events) {
      await supabase.from("events").delete().eq("invitation_id", id);
      if (patch.events.length > 0) {
        await supabase.from("events").insert(
          patch.events.map((e: WeddingEvent, idx: number) => ({
            invitation_id: id,
            name: e.name,
            event_date: e.date,
            day_label: e.dayLabel,
            time_label: e.timeLabel,
            venue: e.venue,
            address: e.address || null,
            map_link: e.mapLink || null,
            lat: e.lat ?? null,
            lng: e.lng ?? null,
            dress_code: e.dressCode || null,
            description: e.description || null,
            sort_order: idx,
          }))
        );
      }
    }

    if (patch.gallery) {
      await supabase.from("gallery_images").delete().eq("invitation_id", id);
      if (patch.gallery.length > 0) {
        await supabase.from("gallery_images").insert(
          patch.gallery.map((g: GalleryImage, idx: number) => ({
            invitation_id: id,
            image_url: g.imageUrl,
            caption: g.caption || null,
            alt_text: g.altText,
            sort_order: idx,
          }))
        );
      }
    }

    return getInvitationById(id, userId);
  }

  return mutateLocalDb((db) => {
    const idx = db.invitations.findIndex((i) => i.id === id && i.userId === userId);
    if (idx === -1) return null;
    const current = db.invitations[idx];
    const nextStatus = patch.status ?? current.status;
    const updated: InvitationData = {
      ...current,
      ...patch,
      slug: patch.slug ? slugify(patch.slug) : current.slug,
      status: nextStatus,
      publishedAt:
        nextStatus === "published" && !current.publishedAt
          ? new Date().toISOString()
          : current.publishedAt,
      updatedAt: new Date().toISOString(),
    };
    if (patch.events) {
      updated.events = patch.events.map((e, i) => ({ ...e, sortOrder: i }));
    }
    if (patch.gallery) {
      updated.gallery = patch.gallery.map((g, i) => ({ ...g, sortOrder: i }));
    }
    db.invitations[idx] = updated;
    return attachLocalStats(updated, db.rsvps, db.views);
  });
}

export async function deleteInvitation(id: string, userId: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return false;
    const { error } = await supabase.from("invitations").delete().eq("id", id).eq("user_id", userId);
    return !error;
  }

  return mutateLocalDb((db) => {
    const before = db.invitations.length;
    db.invitations = db.invitations.filter((i) => !(i.id === id && i.userId === userId));
    if (db.invitations.length === before) return false;
    db.rsvps = db.rsvps.filter((r) => r.invitationId !== id);
    db.views = db.views.filter((v) => v.invitationId !== id);
    return true;
  });
}

export async function listRsvps(invitationId: string): Promise<RsvpRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("rsvps")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return data.map((r) => ({
      id: String(r.id),
      invitationId: String(r.invitation_id),
      guestName: String(r.guest_name),
      phone: r.phone ? String(r.phone) : undefined,
      attending: r.attending as RsvpRecord["attending"],
      guestCount: Number(r.guest_count || 1),
      eventsAttending: Array.isArray(r.events_attending) ? r.events_attending : [],
      dietaryNote: r.dietary_note ? String(r.dietary_note) : undefined,
      message: r.message ? String(r.message) : undefined,
      guestSlug: r.guest_slug ? String(r.guest_slug) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  const db = await readLocalDb();
  return db.rsvps
    .filter((r) => r.invitationId === invitationId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createRsvp(
  invitationId: string,
  payload: Omit<RsvpRecord, "id" | "invitationId" | "createdAt">
): Promise<RsvpRecord> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) throw new Error("Supabase unavailable");
    const { data, error } = await supabase
      .from("rsvps")
      .insert({
        invitation_id: invitationId,
        guest_name: payload.guestName,
        phone: payload.phone || null,
        attending: payload.attending,
        guest_count: payload.guestCount,
        events_attending: payload.eventsAttending,
        dietary_note: payload.dietaryNote || null,
        message: payload.message || null,
        guest_slug: payload.guestSlug || null,
      })
      .select()
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to submit RSVP");
    return {
      id: String(data.id),
      invitationId: String(data.invitation_id),
      guestName: String(data.guest_name),
      phone: data.phone ? String(data.phone) : undefined,
      attending: data.attending as RsvpRecord["attending"],
      guestCount: Number(data.guest_count || 1),
      eventsAttending: Array.isArray(data.events_attending) ? data.events_attending : [],
      dietaryNote: data.dietary_note ? String(data.dietary_note) : undefined,
      message: data.message ? String(data.message) : undefined,
      guestSlug: data.guest_slug ? String(data.guest_slug) : undefined,
      createdAt: String(data.created_at),
    };
  }

  return mutateLocalDb((db) => {
    const record: RsvpRecord = {
      ...payload,
      id: createId("rsvp"),
      invitationId,
      createdAt: new Date().toISOString(),
    };
    db.rsvps.unshift(record);
    return record;
  });
}

export async function recordInvitationView(
  invitationId: string,
  meta: {
    guestSlug?: string;
    deviceType: InvitationViewRecord["deviceType"];
    referrer?: string;
    sessionHash?: string;
  }
): Promise<number> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return 0;
    await supabase.from("invitation_views").insert({
      invitation_id: invitationId,
      guest_slug: meta.guestSlug || null,
      device_type: meta.deviceType,
      referrer: meta.referrer || null,
      session_hash: meta.sessionHash || null,
    });
    const { count } = await supabase
      .from("invitation_views")
      .select("*", { count: "exact", head: true })
      .eq("invitation_id", invitationId);
    return count ?? 0;
  }

  return mutateLocalDb((db) => {
    const duplicate =
      meta.sessionHash &&
      db.views.some(
        (v) =>
          v.invitationId === invitationId &&
          v.sessionHash === meta.sessionHash &&
          Date.now() - new Date(v.viewedAt).getTime() < 1000 * 60 * 30
      );
    if (!duplicate) {
      db.views.push({
        id: createId("view"),
        invitationId,
        guestSlug: meta.guestSlug,
        deviceType: meta.deviceType,
        referrer: meta.referrer,
        sessionHash: meta.sessionHash,
        viewedAt: new Date().toISOString(),
      });
    }
    return db.views.filter((v) => v.invitationId === invitationId).length;
  });
}

export async function getViewAnalytics(invitationId: string) {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return { total: 0, mobile: 0, desktop: 0, tablet: 0 };
    const { data } = await supabase
      .from("invitation_views")
      .select("device_type")
      .eq("invitation_id", invitationId);
    const list = data || [];
    return {
      total: list.length,
      mobile: list.filter((v) => v.device_type === "mobile").length,
      desktop: list.filter((v) => v.device_type === "desktop").length,
      tablet: list.filter((v) => v.device_type === "tablet").length,
    };
  }
  const db = await readLocalDb();
  const list = db.views.filter((v) => v.invitationId === invitationId);
  return {
    total: list.length,
    mobile: list.filter((v) => v.deviceType === "mobile").length,
    desktop: list.filter((v) => v.deviceType === "desktop").length,
    tablet: list.filter((v) => v.deviceType === "tablet").length,
  };
}
