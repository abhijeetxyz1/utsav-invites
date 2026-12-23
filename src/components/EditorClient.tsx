"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  Loader2,
  MessageCircle,
  Plus,
  QrCode,
  Save,
  Smartphone,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import type { InvitationData, SectionVisibility, TemplateId, WeddingEvent } from "@/lib/schema";
import { LANGUAGE_PRESETS } from "@/lib/repository/seed";
import { TEMPLATE_METAS, getTemplateComponent } from "@/templates/registry";
import {
  buildWhatsAppShareUrl,
  cn,
  createId,
  formatDayName,
  getAppBaseUrl,
  slugify,
} from "@/lib/utils";
import { MediaUploadButton } from "./MediaUploadButton";
import { ShareModal } from "./ShareModal";

const STEPS = [
  { id: "template", label: "Template" },
  { id: "couple", label: "Couple" },
  { id: "families", label: "Families" },
  { id: "events", label: "Events" },
  { id: "photos", label: "Photos" },
  { id: "extras", label: "Extras" },
  { id: "preview", label: "Preview" },
  { id: "publish", label: "Publish" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const SECTION_LABELS: Array<{ key: keyof SectionVisibility; label: string }> = [
  { key: "cover", label: "Cover / Hero & Intro Reveal" },
  { key: "blessings", label: "Blessings & Parents" },
  { key: "countdown", label: "Live Countdown Timer" },
  { key: "events", label: "Events Itinerary" },
  { key: "couple", label: "Meet the Bride & Groom" },
  { key: "gallery", label: "Photo Gallery Carousel" },
  { key: "rsvp", label: "RSVP (WhatsApp + Form)" },
  { key: "thingsToKnow", label: "Things to Know Cards" },
  { key: "music", label: "Floating Background Music" },
  { key: "footer", label: "Footer Credit" },
];

const inputCls =
  "w-full min-h-[44px] rounded-xl border border-[#D8CBBF] bg-white px-3.5 py-2.5 text-base text-[#1C1614] placeholder:text-[#9C8D84] focus:outline-none focus:ring-2 focus:ring-[#5E1722]";
const textareaCls =
  "w-full min-h-[82px] rounded-xl border border-[#D8CBBF] bg-white px-3.5 py-2.5 text-base text-[#1C1614] placeholder:text-[#9C8D84] focus:outline-none focus:ring-2 focus:ring-[#5E1722] resize-y";
const labelCls = "block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C4E47] mb-1.5";

export function EditorClient({ initialInvitation }: { initialInvitation: InvitationData }) {
  const [data, setData] = useState<InvitationData>(initialInvitation);
  const [activeStep, setActiveStep] = useState<StepId>("template");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [slugStatus, setSlugStatus] = useState<"idle" | "checking" | "available" | "taken">("idle");
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("http://localhost:3000");
  const [replayIntroKey, setReplayIntroKey] = useState(0);
  const [showIntroInPreview, setShowIntroInPreview] = useState(false);
  const slugTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setOrigin(getAppBaseUrl());
  }, []);

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const update = (updater: (prev: InvitationData) => InvitationData) => {
    setData((prev) => updater(prev));
    setDirty(true);
    setSaveMessage("");
    setSaveError("");
  };

  const checkSlug = (candidate: string) => {
    if (slugTimerRef.current) window.clearTimeout(slugTimerRef.current);
    const clean = slugify(candidate);
    if (!clean) {
      setSlugStatus("idle");
      return;
    }
    setSlugStatus("checking");
    slugTimerRef.current = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/slug-check?slug=${encodeURIComponent(clean)}&excludeId=${encodeURIComponent(data.id)}`
        );
        const json = await res.json();
        setSlugStatus(json.available ? "available" : "taken");
      } catch {
        setSlugStatus("idle");
      }
    }, 320);
  };

  const persist = async (override?: Partial<InvitationData>): Promise<InvitationData | null> => {
    setSaving(true);
    setSaveError("");
    setSaveMessage("");
    const payload: Partial<InvitationData> = {
      title: override?.title ?? data.title,
      slug: override?.slug ?? data.slug,
      templateId: override?.templateId ?? data.templateId,
      status: override?.status ?? data.status,
      language: override?.language ?? data.language,
      weddingDate: override?.weddingDate ?? data.weddingDate,
      coverImageUrl: override?.coverImageUrl ?? data.coverImageUrl,
      ogDescription: override?.ogDescription ?? data.ogDescription,
      musicUrl: override?.musicUrl ?? data.musicUrl,
      musicTitle: override?.musicTitle ?? data.musicTitle,
      rsvpPhone: override?.rsvpPhone ?? data.rsvpPhone,
      rsvpMessageTemplate: override?.rsvpMessageTemplate ?? data.rsvpMessageTemplate,
      couple: override?.couple ?? data.couple,
      families: override?.families ?? data.families,
      events: override?.events ?? data.events,
      gallery: override?.gallery ?? data.gallery,
      extras: override?.extras ?? data.extras,
      settings: override?.settings ?? data.settings,
    };

    try {
      const res = await fetch(`/api/invitations/${data.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setSaveError(json.error || "Could not save changes.");
        return null;
      }
      setData(json.invitation);
      setDirty(false);
      setSaveMessage(
        override?.status === "published"
          ? "Published live!"
          : override?.status === "unpublished"
            ? "Unpublished"
            : "Saved draft"
      );
      return json.invitation;
    } catch {
      setSaveError("Network error while saving.");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const applyLanguagePreset = (lang: "en" | "hi" | "hinglish") => {
    const preset = LANGUAGE_PRESETS[lang];
    update((prev) => ({
      ...prev,
      language: lang,
      families: {
        ...prev.families,
        invocationText: preset.invocationText,
        blessingLine: preset.blessingLine,
        hostLine: preset.hostLine,
        inviteMessage: preset.inviteMessage,
        groomParents: { ...prev.families.groomParents, label: preset.groomLabel },
        brideParents: { ...prev.families.brideParents, label: preset.brideLabel },
      },
    }));
  };

  const moveEvent = (idx: number, dir: -1 | 1) => {
    update((prev) => {
      const next = [...prev.events];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, events: next.map((e, i) => ({ ...e, sortOrder: i })) };
    });
  };

  const addEvent = () => {
    const nextEvent: WeddingEvent = {
      id: createId("evt"),
      name: "Cocktail Brunch",
      date: "2027-02-13",
      dayLabel: "Saturday",
      timeLabel: "12:00 PM – 3:00 PM",
      venue: "Poolside Verandah",
      address: "Udaipur, Rajasthan",
      mapLink: "",
      dressCode: "Resort Chic",
      description: "",
      sortOrder: data.events.length,
    };
    update((prev) => ({ ...prev, events: [...prev.events, nextEvent] }));
  };

  const movePhoto = (idx: number, dir: -1 | 1) => {
    update((prev) => {
      const next = [...prev.gallery];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, gallery: next.map((g, i) => ({ ...g, sortOrder: i })) };
    });
  };

  const stepIndex = STEPS.findIndex((s) => s.id === activeStep);
  const LiveTemplate = getTemplateComponent(data.templateId);
  const liveUrl = `${origin}/i/${data.slug}`;

  return (
    <div className="min-h-dvh bg-[#F5EFE7] text-[#1C1614] flex flex-col">
      {/* Top Editor Bar */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#E1D5C8] bg-[#FFFDF9]/95 backdrop-blur-md px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/dashboard"
            aria-label="Back to dashboard"
            className="w-10 h-10 shrink-0 rounded-full border border-[#DFD4C8] flex items-center justify-center hover:bg-[#F3ECE4]"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-sm font-semibold truncate text-[#1C1614]">{data.title}</h1>
            <p className="text-[11px] text-[#6B5A52] truncate flex items-center gap-1.5">
              <span
                className={cn(
                  "inline-block w-1.5 h-1.5 rounded-full",
                  data.status === "published" ? "bg-emerald-600" : "bg-amber-500"
                )}
              />
              <span className="capitalize">{data.status}</span>
              {dirty && <span>• Unsaved</span>}
              {saveMessage && <span className="text-emerald-700 font-medium">• {saveMessage}</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={saving}
            onClick={() => persist()}
            className="min-h-[40px] px-3.5 rounded-full border border-[#D4C4B4] bg-white text-xs font-semibold text-[#2B1418] inline-flex items-center gap-1.5 hover:bg-[#F6EFE6] cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Save</span>
          </button>

          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="min-h-[40px] px-3.5 rounded-full bg-[#1B6B40] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#175935] cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => {
              setActiveStep("publish");
              setMobileView("edit");
            }}
            className="min-h-[40px] px-4 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#491019] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{data.status === "published" ? "Live" : "Publish"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Edit / Preview Mode Toggle */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#FFFDF9] border-b border-[#E7DDD2] p-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setMobileView("edit")}
          className={cn(
            "min-h-[42px] rounded-xl text-xs font-semibold transition cursor-pointer",
            mobileView === "edit" ? "bg-[#5E1722] text-[#FBF5E9]" : "bg-[#F3ECE4] text-[#4E3F39]"
          )}
        >
          Customize Form
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={cn(
            "min-h-[42px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer",
            mobileView === "preview" ? "bg-[#5E1722] text-[#FBF5E9]" : "bg-[#F3ECE4] text-[#4E3F39]"
          )}
        >
          <Smartphone className="w-3.5 h-3.5" /> Live Preview
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_470px] xl:grid-cols-[minmax(0,1fr)_520px] max-w-[1680px] w-full mx-auto">
        {/* LEFT: Stepper + Editor Form */}
        <section
          className={cn(
            "min-w-0 flex flex-col border-r border-[#E1D5C8] bg-[#FBF7F2]",
            mobileView === "preview" ? "hidden lg:flex" : "flex"
          )}
        >
          {/* Step pills */}
          <div className="border-b border-[#E7DDD2] bg-white/80 px-3 sm:px-5 py-2.5 overflow-x-auto no-scrollbar lg:overflow-visible">
            <div className="flex items-center gap-1.5 min-w-max lg:min-w-0 lg:flex-wrap">
              {STEPS.map((s, idx) => {
                const active = activeStep === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStep(s.id)}
                    className={cn(
                      "min-h-[36px] px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition cursor-pointer",
                      active
                        ? "bg-[#5E1722] text-[#FBF5E9]"
                        : "text-[#5C4E47] hover:bg-[#F3ECE4]"
                    )}
                  >
                    <span className="opacity-65 tabular-nums">{idx + 1}.</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Body */}
          <div className="flex-1 px-4 sm:px-7 py-6 space-y-6 max-w-2xl w-full mx-auto">
            {saveError && (
              <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                {saveError}
              </div>
            )}

            {/* STEP 1: TEMPLATE */}
            {activeStep === "template" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Select Template</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Switch styles anytime — all your names, events, and photos transfer automatically.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TEMPLATE_METAS.map((tpl) => {
                    const active = data.templateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          update((prev) => ({
                            ...prev,
                            templateId: tpl.id,
                            settings: { ...prev.settings, introStyle: tpl.defaultIntro },
                          }))
                        }
                        className={cn(
                          "text-left rounded-2xl overflow-hidden border-2 bg-white transition cursor-pointer",
                          active
                            ? "border-[#5E1722] shadow-md"
                            : "border-[#E7DDD2] hover:border-[#C8B7A6]"
                        )}
                      >
                        <div className="relative h-28 bg-[#2B1418]">
                          <Image
                            src={tpl.previewImage}
                            alt={tpl.name}
                            fill
                            sizes="280px"
                            className="object-cover"
                          />
                          {active && (
                            <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#5E1722] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <div className="p-3.5 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-sm text-[#1C1614]">{tpl.name}</p>
                            <div className="flex gap-1">
                              {tpl.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-3.5 h-3.5 rounded-full border border-black/15"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] text-[#6B5A52]">{tpl.fontLabel}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: COUPLE */}
            {activeStep === "couple" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Couple Details</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Works seamlessly in English, हिन्दी, or Hinglish.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="couple-order" className={labelCls}>Name Order</label>
                    <select
                      id="couple-order"
                      value={data.couple.order}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          couple: { ...p.couple, order: e.target.value as "groom-first" | "bride-first" },
                        }))
                      }
                      className={inputCls}
                    >
                      <option value="groom-first">Groom weds Bride</option>
                      <option value="bride-first">Bride weds Groom</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="wedding-date" className={labelCls}>Wedding Date &amp; Time</label>
                    <input
                      id="wedding-date"
                      type="datetime-local"
                      value={data.weddingDate.slice(0, 16)}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val) update((p) => ({ ...p, weddingDate: `${val}:00+05:30` }));
                      }}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hero-subtitle" className={labelCls}>Cover Subtitle (Date &amp; City)</label>
                  <input
                    id="hero-subtitle"
                    type="text"
                    value={data.couple.heroSubtitle}
                    onChange={(e) =>
                      update((p) => ({ ...p, couple: { ...p.couple, heroSubtitle: e.target.value } }))
                    }
                    className={inputCls}
                    placeholder="12 – 14 February 2027 • Udaipur"
                  />
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3.5">
                  <p className="text-sm font-semibold text-[#5E1722]">Groom</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="groom-first" className={labelCls}>First Name</label>
                      <input
                        id="groom-first"
                        value={data.couple.groom.firstName}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            couple: { ...p.couple, groom: { ...p.couple.groom, firstName: e.target.value } },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="groom-full" className={labelCls}>Full Name</label>
                      <input
                        id="groom-full"
                        value={data.couple.groom.fullName}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            couple: { ...p.couple, groom: { ...p.couple.groom, fullName: e.target.value } },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="groom-bio" className={labelCls}>Short Bio</label>
                    <textarea
                      id="groom-bio"
                      value={data.couple.groom.bio}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          couple: { ...p.couple, groom: { ...p.couple.groom, bio: e.target.value } },
                        }))
                      }
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="groom-ig" className={labelCls}>Instagram Handle (optional)</label>
                    <input
                      id="groom-ig"
                      value={data.couple.groom.instagram || ""}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          couple: { ...p.couple, groom: { ...p.couple.groom, instagram: e.target.value } },
                        }))
                      }
                      placeholder="@vaibhav.m"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3.5">
                  <p className="text-sm font-semibold text-[#5E1722]">Bride</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="bride-first" className={labelCls}>First Name</label>
                      <input
                        id="bride-first"
                        value={data.couple.bride.firstName}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            couple: { ...p.couple, bride: { ...p.couple.bride, firstName: e.target.value } },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="bride-full" className={labelCls}>Full Name</label>
                      <input
                        id="bride-full"
                        value={data.couple.bride.fullName}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            couple: { ...p.couple, bride: { ...p.couple.bride, fullName: e.target.value } },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bride-bio" className={labelCls}>Short Bio</label>
                    <textarea
                      id="bride-bio"
                      value={data.couple.bride.bio}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          couple: { ...p.couple, bride: { ...p.couple.bride, bio: e.target.value } },
                        }))
                      }
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="bride-ig" className={labelCls}>Instagram Handle (optional)</label>
                    <input
                      id="bride-ig"
                      value={data.couple.bride.instagram || ""}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          couple: { ...p.couple, bride: { ...p.couple.bride, instagram: e.target.value } },
                        }))
                      }
                      placeholder="@khushi.s"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="love-note" className={labelCls}>Shared Story / Love Note</label>
                  <textarea
                    id="love-note"
                    value={data.couple.loveNote}
                    onChange={(e) =>
                      update((p) => ({ ...p, couple: { ...p.couple, loveNote: e.target.value } }))
                    }
                    className={textareaCls}
                  />
                </div>
              </div>
            )}

            {/* STEP 3: FAMILIES */}
            {activeStep === "families" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Blessings &amp; Families</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Quick-switch text presets for English, Hindi (हिन्दी), or Hinglish.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["en", "hi", "hinglish"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => applyLanguagePreset(lang)}
                      className={cn(
                        "min-h-[40px] px-4 rounded-full text-xs font-semibold border transition cursor-pointer",
                        data.language === lang
                          ? "bg-[#5E1722] text-[#FBF5E9] border-[#5E1722]"
                          : "bg-white border-[#D8CBBF] text-[#3C2F2B] hover:bg-[#F3ECE4]"
                      )}
                    >
                      {LANGUAGE_PRESETS[lang].label} Preset
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                  <label className="flex items-center justify-between gap-3 cursor-pointer">
                    <span className="text-sm font-medium">Show auspicious invocation</span>
                    <input
                      type="checkbox"
                      checked={data.families.invocationEnabled}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          families: { ...p.families, invocationEnabled: e.target.checked },
                        }))
                      }
                      className="w-5 h-5 accent-[#5E1722]"
                    />
                  </label>
                  <div>
                    <label htmlFor="invocation-text" className={labelCls}>Invocation Text</label>
                    <input
                      id="invocation-text"
                      value={data.families.invocationText}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          families: { ...p.families, invocationText: e.target.value },
                        }))
                      }
                      className={cn(inputCls, "font-devanagari-serif")}
                    />
                  </div>
                  <div>
                    <label htmlFor="blessing-line" className={labelCls}>Blessing Line</label>
                    <input
                      id="blessing-line"
                      value={data.families.blessingLine}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          families: { ...p.families, blessingLine: e.target.value },
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                {(
                  [
                    { key: "groomParents", heading: "Groom's Family" },
                    { key: "brideParents", heading: "Bride's Family" },
                  ] as const
                ).map(({ key, heading }) => (
                  <div key={key} className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                    <p className="text-sm font-semibold text-[#5E1722]">{heading}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Mother&apos;s Name</label>
                        <input
                          value={data.families[key].mother}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              families: {
                                ...p.families,
                                [key]: { ...p.families[key], mother: e.target.value },
                              },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Father&apos;s Name</label>
                        <input
                          value={data.families[key].father}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              families: {
                                ...p.families,
                                [key]: { ...p.families[key], father: e.target.value },
                              },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Grandparents (optional)</label>
                      <input
                        value={data.families[key].grandparents || ""}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            families: {
                              ...p.families,
                              [key]: { ...p.families[key], grandparents: e.target.value },
                            },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}

                <div>
                  <label htmlFor="host-line" className={labelCls}>Host Line</label>
                  <input
                    id="host-line"
                    value={data.families.hostLine}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        families: { ...p.families, hostLine: e.target.value },
                      }))
                    }
                    placeholder="Together with their loving families"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="invite-msg" className={labelCls}>Invitation Message</label>
                  <textarea
                    id="invite-msg"
                    value={data.families.inviteMessage}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        families: { ...p.families, inviteMessage: e.target.value },
                      }))
                    }
                    className={textareaCls}
                  />
                </div>
              </div>
            )}

            {/* STEP 4: EVENTS */}
            {activeStep === "events" && (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-royal-display text-3xl font-semibold">Events Itinerary</h2>
                    <p className="text-sm text-[#6B5A52] mt-1">
                      Add, remove, or reorder events. Every event gets a &ldquo;See the Route&rdquo; Google Maps button.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addEvent}
                    className="shrink-0 min-h-[42px] px-4 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Event
                  </button>
                </div>

                <div className="space-y-4">
                  {data.events.map((ev, idx) => (
                    <div key={ev.id} className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F2EAE0]">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#5E1722]">
                          Event {idx + 1}: {ev.name}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            aria-label="Move event up"
                            onClick={() => moveEvent(idx, -1)}
                            className="w-9 h-9 rounded-full border border-[#DFD4C8] flex items-center justify-center disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === data.events.length - 1}
                            aria-label="Move event down"
                            onClick={() => moveEvent(idx, 1)}
                            className="w-9 h-9 rounded-full border border-[#DFD4C8] flex items-center justify-center disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${ev.name}`}
                            onClick={() =>
                              update((p) => ({
                                ...p,
                                events: p.events.filter((item) => item.id !== ev.id),
                              }))
                            }
                            className="w-9 h-9 rounded-full text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Event Name</label>
                          <input
                            value={ev.name}
                            onChange={(e) =>
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) => (it.id === ev.id ? { ...it, name: e.target.value } : it)),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Date</label>
                          <input
                            type="date"
                            value={ev.date}
                            onChange={(e) =>
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) =>
                                  it.id === ev.id
                                    ? { ...it, date: e.target.value, dayLabel: formatDayName(e.target.value) }
                                    : it
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Time</label>
                          <input
                            value={ev.timeLabel}
                            onChange={(e) =>
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) =>
                                  it.id === ev.id ? { ...it, timeLabel: e.target.value } : it
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Dress Code</label>
                          <input
                            value={ev.dressCode || ""}
                            onChange={(e) =>
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) =>
                                  it.id === ev.id ? { ...it, dressCode: e.target.value } : it
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Venue Name</label>
                        <input
                          value={ev.venue}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              events: p.events.map((it) =>
                                it.id === ev.id ? { ...it, venue: e.target.value } : it
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Full Address (optional)</label>
                        <input
                          value={ev.address || ""}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              events: p.events.map((it) =>
                                it.id === ev.id ? { ...it, address: e.target.value } : it
                              ),
                            }))
                          }
                          placeholder="City Palace Complex, Udaipur"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Short Description (optional)</label>
                        <textarea
                          value={ev.description || ""}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              events: p.events.map((it) =>
                                it.id === ev.id ? { ...it, description: e.target.value } : it
                              ),
                            }))
                          }
                          placeholder="Marigolds, dhol beats, and morning blessings..."
                          className={textareaCls}
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Google Maps Link (or leave empty to auto-search venue)</label>
                        <input
                          type="url"
                          value={ev.mapLink || ""}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              events: p.events.map((it) =>
                                it.id === ev.id ? { ...it, mapLink: e.target.value } : it
                              ),
                            }))
                          }
                          placeholder="https://maps.google.com/?q=..."
                          className={inputCls}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Latitude (optional)</label>
                          <input
                            type="number"
                            step="any"
                            value={ev.lat ?? ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) =>
                                  it.id === ev.id ? { ...it, lat: v === "" ? null : Number(v) } : it
                                ),
                              }));
                            }}
                            placeholder="24.5764"
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Longitude (optional)</label>
                          <input
                            type="number"
                            step="any"
                            value={ev.lng ?? ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              update((p) => ({
                                ...p,
                                events: p.events.map((it) =>
                                  it.id === ev.id ? { ...it, lng: v === "" ? null : Number(v) } : it
                                ),
                              }));
                            }}
                            placeholder="73.6835"
                            className={inputCls}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: PHOTOS */}
            {activeStep === "photos" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Photos &amp; Compression</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Images are automatically resized and compressed to WebP right in your browser for fast 4G loading.
                  </p>
                </div>

                {/* Cover + Portraits */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-white border border-[#E7DDD2] p-3 space-y-2.5">
                    <p className="text-xs font-semibold text-[#3C2F2B]">Hero Cover</p>
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-200">
                      <Image src={data.coverImageUrl || "/images/hero-couple.jpg"} alt="Cover" fill sizes="180px" className="object-cover" />
                    </div>
                    <MediaUploadButton
                      kind="image"
                      label="Replace"
                      className="w-full justify-center"
                      onUploaded={(url) => update((p) => ({ ...p, coverImageUrl: url }))}
                    />
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E7DDD2] p-3 space-y-2.5">
                    <p className="text-xs font-semibold text-[#3C2F2B]">Groom Portrait</p>
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-200">
                      <Image src={data.couple.groom.photoUrl || "/images/groom-portrait.jpg"} alt="Groom" fill sizes="180px" className="object-cover object-top" />
                    </div>
                    <MediaUploadButton
                      kind="image"
                      label="Replace"
                      className="w-full justify-center"
                      onUploaded={(url) =>
                        update((p) => ({ ...p, couple: { ...p.couple, groom: { ...p.couple.groom, photoUrl: url } } }))
                      }
                    />
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E7DDD2] p-3 space-y-2.5">
                    <p className="text-xs font-semibold text-[#3C2F2B]">Bride Portrait</p>
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-200">
                      <Image src={data.couple.bride.photoUrl || "/images/bride-portrait.jpg"} alt="Bride" fill sizes="180px" className="object-cover object-top" />
                    </div>
                    <MediaUploadButton
                      kind="image"
                      label="Replace"
                      className="w-full justify-center"
                      onUploaded={(url) =>
                        update((p) => ({ ...p, couple: { ...p.couple, bride: { ...p.couple.bride, photoUrl: url } } }))
                      }
                    />
                  </div>
                </div>

                {/* Gallery */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1C1614]">
                      Carousel Gallery ({data.gallery.length})
                    </p>
                    <MediaUploadButton
                      kind="image"
                      label="Add Gallery Photo"
                      onUploaded={(url, meta) =>
                        update((p) => ({
                          ...p,
                          gallery: [
                            ...p.gallery,
                            {
                              id: createId("gal"),
                              imageUrl: url,
                              caption: "",
                              altText: meta?.name || "Wedding memory",
                              sortOrder: p.gallery.length,
                            },
                          ],
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-3">
                    {data.gallery.map((g, idx) => (
                      <div key={g.id} className="flex items-center gap-3 rounded-xl border border-[#EFE5D9] p-2.5 bg-[#FCF9F5]">
                        <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                          <Image src={g.imageUrl} alt={g.altText} fill sizes="80px" className="object-cover" />
                        </div>
                        <input
                          value={g.caption || ""}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              gallery: p.gallery.map((it) =>
                                it.id === g.id ? { ...it, caption: e.target.value } : it
                              ),
                            }))
                          }
                          placeholder="Photo caption (optional)"
                          className="min-w-0 flex-1 min-h-[40px] rounded-lg border border-[#DFD4C8] bg-white px-3 text-sm"
                        />
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            aria-label="Move photo up"
                            onClick={() => movePhoto(idx, -1)}
                            className="w-8 h-8 rounded-full border border-[#DFD4C8] flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === data.gallery.length - 1}
                            aria-label="Move photo down"
                            onClick={() => movePhoto(idx, 1)}
                            className="w-8 h-8 rounded-full border border-[#DFD4C8] flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Remove photo"
                            onClick={() =>
                              update((p) => ({
                                ...p,
                                gallery: p.gallery.filter((it) => it.id !== g.id),
                              }))
                            }
                            className="w-8 h-8 rounded-full text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: EXTRAS & MUSIC */}
            {activeStep === "extras" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Extras, Music &amp; RSVP</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Add helpful wedding notes, upload optional background music, and configure WhatsApp RSVP.
                  </p>
                </div>

                {/* Audio upload */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#5E1722]">Background Music (optional)</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Track Title</label>
                      <input
                        value={data.musicTitle || ""}
                        onChange={(e) => update((p) => ({ ...p, musicTitle: e.target.value }))}
                        placeholder="Royal Evening Tanpura"
                        className={inputCls}
                      />
                    </div>
                    <div className="flex items-end gap-2">
                      <MediaUploadButton
                        kind="audio"
                        label="Upload MP3 / WAV"
                        onUploaded={(url, meta) =>
                          update((p) => ({
                            ...p,
                            musicUrl: url,
                            musicTitle: p.musicTitle || meta?.name?.replace(/\.[^/.]+$/, "") || "Wedding Music",
                          }))
                        }
                      />
                      {data.musicUrl && (
                        <button
                          type="button"
                          onClick={() => update((p) => ({ ...p, musicUrl: "" }))}
                          className="min-h-[42px] px-3 rounded-xl text-xs text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  {data.musicUrl && (
                    <audio controls src={data.musicUrl} className="w-full h-10" preload="none" />
                  )}
                </div>

                {/* WhatsApp RSVP */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#5E1722]">WhatsApp RSVP</p>
                  <div>
                    <label className={labelCls}>Host WhatsApp Number (with country code)</label>
                    <input
                      value={data.rsvpPhone}
                      onChange={(e) => update((p) => ({ ...p, rsvpPhone: e.target.value }))}
                      placeholder="919876543210"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Prefilled Message ({`{guest}`} auto-replaces name)</label>
                    <textarea
                      value={data.rsvpMessageTemplate}
                      onChange={(e) => update((p) => ({ ...p, rsvpMessageTemplate: e.target.value }))}
                      className={textareaCls}
                    />
                  </div>
                </div>

                {/* Things to know */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3.5">
                  <p className="text-sm font-semibold text-[#5E1722]">Things to Know Cards</p>
                  <div>
                    <label className={labelCls}>Hashtag</label>
                    <input
                      value={data.extras.hashtag}
                      onChange={(e) => update((p) => ({ ...p, extras: { ...p.extras, hashtag: e.target.value } }))}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Weather Note</label>
                    <textarea
                      value={data.extras.weatherNote}
                      onChange={(e) => update((p) => ({ ...p, extras: { ...p.extras, weatherNote: e.target.value } }))}
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Attire / Dress Code Summary</label>
                    <textarea
                      value={data.extras.dressCodeSummary}
                      onChange={(e) => update((p) => ({ ...p, extras: { ...p.extras, dressCodeSummary: e.target.value } }))}
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Parking &amp; Valet</label>
                    <input
                      value={data.extras.parkingNote}
                      onChange={(e) => update((p) => ({ ...p, extras: { ...p.extras, parkingNote: e.target.value } }))}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Note on Gifts (optional)</label>
                    <input
                      value={data.extras.giftNote || ""}
                      onChange={(e) => update((p) => ({ ...p, extras: { ...p.extras, giftNote: e.target.value } }))}
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Stay recommendations */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#5E1722]">Stay Recommendations</p>
                    <button
                      type="button"
                      onClick={() =>
                        update((p) => ({
                          ...p,
                          extras: {
                            ...p.extras,
                            stayRecommendations: [
                              ...p.extras.stayRecommendations,
                              { name: "New Hotel", note: "Close to the wedding venue.", mapLink: "" },
                            ],
                          },
                        }))
                      }
                      className="min-h-[38px] px-3 rounded-full border border-[#5E1722]/30 text-[#5E1722] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#5E1722]/5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Stay
                    </button>
                  </div>
                  {data.extras.stayRecommendations.map((stay, idx) => (
                    <div key={idx} className="rounded-xl border border-[#EFE5D9] bg-[#FCF9F5] p-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#5C4E47]">Stay {idx + 1}</span>
                        <button
                          type="button"
                          aria-label={`Remove stay ${stay.name}`}
                          onClick={() =>
                            update((p) => ({
                              ...p,
                              extras: {
                                ...p.extras,
                                stayRecommendations: p.extras.stayRecommendations.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          className="w-8 h-8 rounded-full text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        value={stay.name}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            extras: {
                              ...p.extras,
                              stayRecommendations: p.extras.stayRecommendations.map((it, i) =>
                                i === idx ? { ...it, name: e.target.value } : it
                              ),
                            },
                          }))
                        }
                        placeholder="Hotel name"
                        className={inputCls}
                      />
                      <input
                        value={stay.note}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            extras: {
                              ...p.extras,
                              stayRecommendations: p.extras.stayRecommendations.map((it, i) =>
                                i === idx ? { ...it, note: e.target.value } : it
                              ),
                            },
                          }))
                        }
                        placeholder="Distance, shuttle, or booking code"
                        className={inputCls}
                      />
                      <input
                        type="url"
                        value={stay.mapLink || ""}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            extras: {
                              ...p.extras,
                              stayRecommendations: p.extras.stayRecommendations.map((it, i) =>
                                i === idx ? { ...it, mapLink: e.target.value } : it
                              ),
                            },
                          }))
                        }
                        placeholder="https://maps.google.com/?q=..."
                        className={inputCls}
                      />
                    </div>
                  ))}
                </div>

                {/* Custom info cards */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#5E1722]">Custom Info Cards</p>
                    <button
                      type="button"
                      onClick={() =>
                        update((p) => ({
                          ...p,
                          extras: {
                            ...p.extras,
                            customCards: [
                              ...p.extras.customCards,
                              { id: createId("card"), title: "Airport Transfers", body: "Share your flight number with us for pickup." },
                            ],
                          },
                        }))
                      }
                      className="min-h-[38px] px-3 rounded-full border border-[#5E1722]/30 text-[#5E1722] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#5E1722]/5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Card
                    </button>
                  </div>
                  {data.extras.customCards.map((card) => (
                    <div key={card.id} className="rounded-xl border border-[#EFE5D9] bg-[#FCF9F5] p-3 space-y-2.5">
                      <div className="flex items-center gap-2">
                        <input
                          value={card.title}
                          onChange={(e) =>
                            update((p) => ({
                              ...p,
                              extras: {
                                ...p.extras,
                                customCards: p.extras.customCards.map((it) =>
                                  it.id === card.id ? { ...it, title: e.target.value } : it
                                ),
                              },
                            }))
                          }
                          placeholder="Card heading"
                          className={cn(inputCls, "flex-1")}
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${card.title}`}
                          onClick={() =>
                            update((p) => ({
                              ...p,
                              extras: {
                                ...p.extras,
                                customCards: p.extras.customCards.filter((it) => it.id !== card.id),
                              },
                            }))
                          }
                          className="w-10 h-10 shrink-0 rounded-full text-red-700 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        value={card.body}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            extras: {
                              ...p.extras,
                              customCards: p.extras.customCards.map((it) =>
                                it.id === card.id ? { ...it, body: e.target.value } : it
                              ),
                            },
                          }))
                        }
                        placeholder="Details for guests..."
                        className={textareaCls}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 7: PREVIEW & SECTION TOGGLES */}
            {activeStep === "preview" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Sections &amp; Intro</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Toggle any section on or off and choose your opening reveal animation.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4E47]">
                    Opening Reveal Style
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["curtain", "envelope", "minimal"] as const).map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() =>
                          update((p) => ({ ...p, settings: { ...p.settings, introStyle: style } }))
                        }
                        className={cn(
                          "min-h-[44px] rounded-xl text-xs font-semibold capitalize border transition cursor-pointer",
                          data.settings.introStyle === style
                            ? "bg-[#5E1722] text-[#FBF5E9] border-[#5E1722]"
                            : "bg-white border-[#D8CBBF] text-[#3C2F2B]"
                        )}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowIntroInPreview(true);
                      setReplayIntroKey((k) => k + 1);
                      setMobileView("preview");
                    }}
                    className="min-h-[40px] px-4 rounded-full border border-[#5E1722]/30 text-[#5E1722] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#5E1722]/5"
                  >
                    <Eye className="w-3.5 h-3.5" /> Replay Intro in Preview
                  </button>
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] divide-y divide-[#F0E8DE]">
                  {SECTION_LABELS.map(({ key, label }) => (
                    <label
                      key={key}
                      className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer hover:bg-[#FCF9F5]"
                    >
                      <span className="text-sm font-medium text-[#2B1418]">{label}</span>
                      <input
                        type="checkbox"
                        checked={data.settings.sectionVisibility[key]}
                        onChange={(e) =>
                          update((p) => ({
                            ...p,
                            settings: {
                              ...p.settings,
                              sectionVisibility: {
                                ...p.settings.sectionVisibility,
                                [key]: e.target.checked,
                              },
                            },
                          }))
                        }
                        className="w-5 h-5 accent-[#5E1722] cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 8: PUBLISH */}
            {activeStep === "publish" && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-royal-display text-3xl font-semibold">Publish &amp; Share Link</h2>
                  <p className="text-sm text-[#6B5A52] mt-1">
                    Set the invitation title and custom URL slug for WhatsApp link previews.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-5 space-y-4">
                  <div>
                    <label htmlFor="pub-title" className={labelCls}>Invitation Title (shown on WhatsApp preview)</label>
                    <input
                      id="pub-title"
                      value={data.title}
                      onChange={(e) => {
                        const nextTitle = e.target.value;
                        const suggested = slugify(nextTitle.replace(/\binvitation\b/gi, "").trim() || nextTitle);
                        update((p) => ({ ...p, title: nextTitle, slug: suggested }));
                        checkSlug(suggested);
                      }}
                      placeholder="Vaibhav & Khushi Invitation"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="pub-slug" className={labelCls}>Custom Share Slug</label>
                    <div className="flex items-center rounded-xl border border-[#D8CBBF] bg-[#FBF7F2] overflow-hidden focus-within:ring-2 focus-within:ring-[#5E1722]">
                      <span className="px-3 text-xs text-[#6B5A52] font-mono shrink-0 border-r border-[#E2D6C9] py-3">
                        /i/
                      </span>
                      <input
                        id="pub-slug"
                        value={data.slug}
                        onChange={(e) => {
                          const s = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                          update((p) => ({ ...p, slug: s }));
                          checkSlug(s);
                        }}
                        className="flex-1 min-w-0 bg-white px-3 py-2.5 text-sm font-mono focus:outline-none min-h-[44px]"
                      />
                    </div>
                    <div className="mt-1.5 text-xs flex items-center gap-1.5">
                      {slugStatus === "checking" && <span className="text-[#6B5A52]">Checking availability...</span>}
                      {slugStatus === "available" && (
                        <span className="text-emerald-700 inline-flex items-center gap-1 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Available!
                        </span>
                      )}
                      {slugStatus === "taken" && (
                        <span className="text-red-700 inline-flex items-center gap-1 font-medium">
                          <XCircle className="w-3.5 h-3.5" /> Already taken — try adding your year or city.
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pub-og" className={labelCls}>WhatsApp / Social Preview Description</label>
                    <textarea
                      id="pub-og"
                      value={data.ogDescription}
                      onChange={(e) => update((p) => ({ ...p, ogDescription: e.target.value }))}
                      className={textareaCls}
                      placeholder="Join us to celebrate our wedding weekend..."
                    />
                  </div>

                  {/* WhatsApp preview card mockup */}
                  <div className="rounded-xl bg-[#EFEAE2] p-3 space-y-1">
                    <p className="text-[10px] uppercase tracking-wider text-[#667781] font-semibold">
                      WhatsApp Link Preview
                    </p>
                    <div className="rounded-lg bg-white overflow-hidden border border-black/10 max-w-sm">
                      <div className="relative h-28 bg-[#4A0E17]">
                        <Image
                          src={data.coverImageUrl || "/images/hero-couple.jpg"}
                          alt="OG preview"
                          fill
                          sizes="320px"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-2.5 space-y-0.5">
                        <p className="text-[10px] uppercase text-[#667781]">{origin.replace(/^https?:\/\//, "")}</p>
                        <p className="text-sm font-semibold text-[#111B21] truncate">{data.title}</p>
                        <p className="text-xs text-[#667781] line-clamp-2">{data.ogDescription}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      disabled={saving || slugStatus === "taken"}
                      onClick={() => persist({ status: "published" })}
                      className="min-h-[48px] px-6 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#491019] disabled:opacity-50 cursor-pointer"
                    >
                      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      <span>{data.status === "published" ? "Update Live Invite" : "Publish Now"}</span>
                    </button>

                    {data.status === "published" && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => persist({ status: "unpublished" })}
                        className="min-h-[48px] px-5 rounded-full border border-[#D8CBBF] text-[#5C4E47] text-sm font-medium hover:bg-[#F3ECE4] cursor-pointer"
                      >
                        Unpublish
                      </button>
                    )}
                  </div>
                </div>

                {/* Live share actions */}
                <div className="rounded-2xl bg-white border border-[#E7DDD2] p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4E47]">
                    Share Your Link
                  </p>
                  <div className="flex items-center gap-2 rounded-xl bg-[#F6EFE6] border border-[#E3D7C9] p-2.5">
                    <span className="text-xs font-mono truncate flex-1">{liveUrl}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard.writeText(liveUrl);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="min-h-[36px] px-3 rounded-full bg-[#2B1418] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <a
                      href={buildWhatsAppShareUrl(liveUrl, data.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] rounded-full bg-[#1B6B40] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setShareOpen(true)}
                      className="min-h-[44px] rounded-full border border-[#5E1722]/30 text-[#5E1722] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" /> QR &amp; Guest Links
                    </button>
                    <Link
                      href={`/i/${data.slug}`}
                      target="_blank"
                      className="min-h-[44px] rounded-full border border-[#D8CBBF] text-[#2B1418] text-xs font-semibold flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Open Live
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Prev / Next Stepper footer */}
            <div className="pt-6 border-t border-[#E5D9CC] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setActiveStep(STEPS[stepIndex - 1].id)}
                className="min-h-[44px] px-4 rounded-full border border-[#D8CBBF] bg-white text-xs font-semibold text-[#3C2F2B] disabled:opacity-35 cursor-pointer"
              >
                Previous
              </button>
              <span className="text-xs text-[#7D6C63]">
                Step {stepIndex + 1} of {STEPS.length}
              </span>
              {stepIndex < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStep(STEPS[stepIndex + 1].id)}
                  className="min-h-[44px] px-5 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold cursor-pointer"
                >
                  Next: {STEPS[stepIndex + 1].label}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => persist({ status: "published" })}
                  className="min-h-[44px] px-5 rounded-full bg-[#1B6B40] text-white text-xs font-semibold cursor-pointer"
                >
                  Publish
                </button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT: Sticky Phone Frame Live Preview */}
        <aside
          className={cn(
            "bg-[#ECE3D8] lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] flex flex-col items-center justify-start px-4 py-5 overflow-hidden",
            mobileView === "edit" ? "hidden lg:flex" : "flex min-h-[calc(100dvh-8rem)]"
          )}
        >
          {/* Template switcher bar inside preview */}
          <div className="w-full max-w-[393px] mb-3 grid grid-cols-3 gap-1.5 pb-1">
            {TEMPLATE_METAS.map((tpl) => {
              const active = data.templateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  title={tpl.name}
                  onClick={() =>
                    update((prev) => ({
                      ...prev,
                      templateId: tpl.id as TemplateId,
                      settings: { ...prev.settings, introStyle: tpl.defaultIntro },
                    }))
                  }
                  className={cn(
                    "min-h-[34px] px-2 rounded-full text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 border transition cursor-pointer truncate",
                    active
                      ? "bg-[#2B1418] text-[#FBF5E9] border-[#2B1418]"
                      : "bg-white/85 text-[#4E3F39] border-[#D8CBBF] hover:bg-white"
                  )}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                    style={{ backgroundColor: tpl.accentHex }}
                  />
                  <span className="truncate">{tpl.name.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* 393px iPhone Frame */}
          <div className="relative w-full max-w-[393px] flex-1 min-h-0 rounded-[40px] border-[8px] border-[#1D1614] bg-white shadow-[0_24px_70px_rgba(29,22,20,0.28)] overflow-hidden flex flex-col">
            {/* Notch bar */}
            <div className="h-7 shrink-0 bg-[#1D1614] flex items-center justify-center relative">
              <div className="w-20 h-3.5 rounded-full bg-black" />
              <span className="absolute right-4 text-[10px] text-white/55 font-mono">393px</span>
            </div>

            <div className="relative flex-1 min-h-0 overflow-y-auto overflow-x-clip bg-white">
              <LiveTemplate
                key={`${data.templateId}-${replayIntroKey}-${showIntroInPreview ? "intro" : "open"}`}
                invitation={data}
                isPreview={true}
                skipIntro={!showIntroInPreview}
                onOpen={() => setShowIntroInPreview(false)}
              />
            </div>
          </div>
        </aside>
      </div>

      <ShareModal invitation={data} open={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}
