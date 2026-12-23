"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Copy, Download, Eye, MessageCircle, Monitor, Smartphone, Sparkles, Users } from "lucide-react";
import type { InvitationData, RsvpRecord, RsvpStatus } from "@/lib/schema";
import { buildWhatsAppShareUrl, cn, formatDisplayDate, getAppBaseUrl } from "@/lib/utils";

export function RsvpsClient({
  invitation,
  rsvps,
  views,
}: {
  invitation: InvitationData;
  rsvps: RsvpRecord[];
  views: { total: number; mobile: number; desktop: number; tablet: number };
}) {
  const [filter, setFilter] = useState<"all" | RsvpStatus>("all");
  const [guestName, setGuestName] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    setOrigin(getAppBaseUrl());
  }, []);

  const guestInviteUrl = guestName.trim()
    ? `${origin}/i/${invitation.slug}?guest=${encodeURIComponent(guestName.trim().replace(/\s+/g, "-"))}`
    : `${origin}/i/${invitation.slug}`;

  const filtered = filter === "all" ? rsvps : rsvps.filter((r) => r.attending === filter);
  const yesCount = rsvps.filter((r) => r.attending === "yes").length;
  const maybeCount = rsvps.filter((r) => r.attending === "maybe").length;
  const noCount = rsvps.filter((r) => r.attending === "no").length;
  const totalGuestsAttending = rsvps
    .filter((r) => r.attending === "yes")
    .reduce((sum, r) => sum + (r.guestCount || 1), 0);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E1722] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to dashboard
          </Link>
          <h1 className="font-royal-display text-4xl font-semibold text-[#1C1614]">
            {invitation.title}
          </h1>
          <p className="text-sm text-[#6B5A52]">Guest RSVP responses &amp; invitation analytics</p>
        </div>
        <a
          href={`/api/invitations/${invitation.id}/rsvps/export`}
          className="min-h-[46px] px-5 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#491019] transition"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52] flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" /> Page Views
          </p>
          <p className="font-royal-display text-4xl font-semibold text-[#1C1614] tabular-nums mt-1">
            {views.total}
          </p>
          <p className="text-[11px] text-[#7D6C63] mt-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1"><Smartphone className="w-3 h-3" /> {views.mobile}</span>
            <span className="inline-flex items-center gap-1"><Monitor className="w-3 h-3" /> {views.desktop}</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> Total Responses
          </p>
          <p className="font-royal-display text-4xl font-semibold text-[#1C1614] tabular-nums mt-1">
            {rsvps.length}
          </p>
          <p className="text-[11px] text-[#7D6C63] mt-1">
            {yesCount} yes • {maybeCount} maybe • {noCount} no
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#1B6B40]">Confirmed Guests</p>
          <p className="font-royal-display text-4xl font-semibold text-[#1B6B40] tabular-nums mt-1">
            {totalGuestsAttending}
          </p>
          <p className="text-[11px] text-[#7D6C63] mt-1">Total headcount attending</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52]">Live Link</p>
          <p className="text-sm font-mono font-semibold text-[#5E1722] mt-2 truncate">
            /i/{invitation.slug}
          </p>
          <Link
            href={`/dashboard/editor/${invitation.id}`}
            className="text-xs font-medium text-[#5E1722] underline underline-offset-2 mt-1 inline-block"
          >
            Open editor
          </Link>
        </div>
      </div>

      {/* Personalized Guest Link Generator */}
      <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#B98E38]" />
          <h2 className="text-sm font-semibold text-[#1C1614]">Personalized Guest Link Generator</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto] gap-2.5">
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Type guest or family name (e.g. Sharma Family)"
            className="min-h-[44px] rounded-xl border border-[#D8CBBF] bg-[#FCF9F5] px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
          />
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(guestInviteUrl);
              setCopiedLink(true);
              window.setTimeout(() => setCopiedLink(false), 2000);
            }}
            className="min-h-[44px] px-4 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? "Copied" : "Copy Link"}</span>
          </button>
          <a
            href={buildWhatsAppShareUrl(guestInviteUrl, invitation.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 rounded-full bg-[#1B6B40] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>
        </div>
        <p className="text-xs font-mono text-[#6B5A52] truncate">{guestInviteUrl}</p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `All (${rsvps.length})` },
            { id: "yes", label: `Attending (${yesCount})` },
            { id: "maybe", label: `Maybe (${maybeCount})` },
            { id: "no", label: `Declined (${noCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "min-h-[40px] px-4 rounded-full text-xs font-semibold border transition cursor-pointer",
              filter === tab.id
                ? "bg-[#5E1722] text-[#FBF5E9] border-[#5E1722]"
                : "bg-white text-[#4E3F39] border-[#DFD4C8] hover:bg-[#F5EEE5]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Responsive table / mobile card list */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-[#D8CBBF] p-10 text-center text-sm text-[#6B5A52]">
          No RSVP responses match this filter yet.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl bg-white border border-[#E7DDD2] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-[#1C1614]">{r.guestName}</h2>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide",
                      r.attending === "yes" && "bg-emerald-100 text-emerald-900",
                      r.attending === "maybe" && "bg-amber-100 text-amber-900",
                      r.attending === "no" && "bg-stone-200 text-stone-700"
                    )}
                  >
                    {r.attending === "yes" ? `Yes • ${r.guestCount}` : r.attending}
                  </span>
                  {r.dietaryNote && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] bg-[#F5EEE5] text-[#5C493F]">
                      {r.dietaryNote}
                    </span>
                  )}
                </div>
                {r.eventsAttending.length > 0 && (
                  <p className="text-xs text-[#6B5A52]">
                    Events: {r.eventsAttending.join(" · ")}
                  </p>
                )}
                {r.message && (
                  <p className="text-sm text-[#3E302A] italic">&ldquo;{r.message}&rdquo;</p>
                )}
                <p className="text-[11px] text-[#8C7B72]">
                  {formatDisplayDate(r.createdAt)}
                  {r.phone ? ` • ${r.phone}` : ""}
                </p>
              </div>
              {r.phone && (
                <a
                  href={`https://wa.me/${r.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 min-h-[40px] px-4 rounded-full border border-[#1B6B40]/40 text-[#1B6B40] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-emerald-50"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Message
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
