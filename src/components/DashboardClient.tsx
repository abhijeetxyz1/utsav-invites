"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  Globe,
  Plus,
  QrCode,
  Trash2,
  Users,
} from "lucide-react";
import type { InvitationData } from "@/lib/schema";
import { getTemplateMeta } from "@/templates/registry";
import { cn, formatDisplayDate, getAppBaseUrl } from "@/lib/utils";
import { ShareModal } from "./ShareModal";

export function DashboardClient({
  initialInvitations,
}: {
  initialInvitations: InvitationData[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialInvitations);
  const [shareTarget, setShareTarget] = useState<InvitationData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleCopyLink = async (inv: InvitationData) => {
    const url = `${getAppBaseUrl()}/i/${inv.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(inv.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const togglePublish = async (inv: InvitationData) => {
    setBusyId(inv.id);
    const nextStatus = inv.status === "published" ? "unpublished" : "published";
    try {
      const res = await fetch(`/api/invitations/${inv.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems((prev) => prev.map((it) => (it.id === inv.id ? data.invitation : it)));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (inv: InvitationData) => {
    if (!window.confirm(`Delete "${inv.title}" and all its RSVPs? This cannot be undone.`)) return;
    setBusyId(inv.id);
    try {
      const res = await fetch(`/api/invitations/${inv.id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((it) => it.id !== inv.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const totalViews = items.reduce((acc, i) => acc + (i.stats?.views ?? 0), 0);
  const totalRsvps = items.reduce((acc, i) => acc + (i.stats?.rsvps ?? 0), 0);
  const totalAttending = items.reduce((acc, i) => acc + (i.stats?.attendingGuests ?? 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#5E1722] font-semibold">
            Studio Dashboard
          </p>
          <h1 className="font-royal-display text-4xl font-semibold text-[#1C1614] mt-1">
            Your Invitations
          </h1>
        </div>
        <Link
          href="/dashboard/new"
          className="min-h-[46px] px-5 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#491019] transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Create Invitation</span>
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52]">Total Views</p>
          <p className="font-royal-display text-3xl sm:text-4xl font-semibold text-[#1C1614] tabular-nums mt-1">
            {totalViews}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52]">RSVPs</p>
          <p className="font-royal-display text-3xl sm:text-4xl font-semibold text-[#1C1614] tabular-nums mt-1">
            {totalRsvps}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E7DDD2] p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5A52]">Guests Yes</p>
          <p className="font-royal-display text-3xl sm:text-4xl font-semibold text-[#1B6B40] tabular-nums mt-1">
            {totalAttending}
          </p>
        </div>
      </div>

      {/* Invitation cards */}
      {items.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-[#D8CBBF] p-10 text-center space-y-4">
          <p className="font-royal-display text-2xl font-semibold text-[#2B1418]">
            No invitations yet
          </p>
          <p className="text-sm text-[#6B5A52] max-w-sm mx-auto">
            Pick one of our 6 wedding templates, fill in your story and events, and publish a shareable WhatsApp link in minutes.
          </p>
          <Link
            href="/dashboard/new"
            className="min-h-[46px] px-6 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Start First Invitation</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((inv) => {
            const tpl = getTemplateMeta(inv.templateId);
            const isPublished = inv.status === "published";
            return (
              <article
                key={inv.id}
                className="rounded-3xl bg-white border border-[#E7DDD2] overflow-hidden shadow-[0_6px_28px_rgba(43,20,24,0.05)] flex flex-col"
              >
                <div className="relative h-44 bg-[#2B1418] overflow-hidden">
                  <Image
                    src={inv.coverImageUrl || tpl.previewImage}
                    alt={inv.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={cn(
                        "px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md",
                        isPublished
                          ? "bg-emerald-600/90 text-white"
                          : "bg-amber-100/95 text-amber-950"
                      )}
                    >
                      {inv.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/50 text-white backdrop-blur-md">
                      {tpl.name}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h2 className="font-royal-display text-2xl font-semibold leading-tight truncate">
                      {inv.title}
                    </h2>
                    <p className="text-xs text-white/80 mt-0.5 truncate">
                      /i/{inv.slug} • {formatDisplayDate(inv.weddingDate)}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="grid grid-cols-3 gap-2 text-center bg-[#FBF7F2] rounded-2xl p-3 border border-[#EFE5D9]">
                    <div>
                      <p className="text-xs text-[#6B5A52] flex items-center justify-center gap-1">
                        <Eye className="w-3.5 h-3.5" /> Views
                      </p>
                      <p className="text-lg font-semibold text-[#1C1614] tabular-nums">
                        {inv.stats?.views ?? 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B5A52] flex items-center justify-center gap-1">
                        <Users className="w-3.5 h-3.5" /> RSVPs
                      </p>
                      <p className="text-lg font-semibold text-[#1C1614] tabular-nums">
                        {inv.stats?.rsvps ?? 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B5A52]">Attending</p>
                      <p className="text-lg font-semibold text-[#1B6B40] tabular-nums">
                        {inv.stats?.attendingGuests ?? 0}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/dashboard/editor/${inv.id}`}
                      className="min-h-[44px] rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#491019] transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Invite
                    </Link>
                    <button
                      type="button"
                      onClick={() => setShareTarget(inv)}
                      className="min-h-[44px] rounded-full bg-[#1B6B40] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#175935] transition cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Share &amp; QR
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0E8DE]">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(inv)}
                        className="min-h-[38px] px-3 rounded-full border border-[#DFD4C8] text-xs font-medium text-[#3C2F2B] inline-flex items-center gap-1.5 hover:bg-[#F5EEE5] cursor-pointer"
                      >
                        {copiedId === inv.id ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === inv.id ? "Copied" : "Copy"}</span>
                      </button>
                      <Link
                        href={`/dashboard/${inv.id}/rsvps`}
                        className="min-h-[38px] px-3 rounded-full border border-[#DFD4C8] text-xs font-medium text-[#3C2F2B] inline-flex items-center gap-1.5 hover:bg-[#F5EEE5]"
                      >
                        <Users className="w-3.5 h-3.5" /> Guests
                      </Link>
                      <Link
                        href={`/i/${inv.slug}?preview=open`}
                        target="_blank"
                        className="min-h-[38px] px-3 rounded-full border border-[#DFD4C8] text-xs font-medium text-[#3C2F2B] inline-flex items-center gap-1.5 hover:bg-[#F5EEE5]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> View
                      </Link>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={busyId === inv.id}
                        onClick={() => togglePublish(inv)}
                        className="min-h-[38px] px-3 rounded-full text-xs font-medium text-[#5E1722] hover:bg-[#5E1722]/10 inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{isPublished ? "Unpublish" : "Publish"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyId === inv.id}
                        onClick={() => handleDelete(inv)}
                        aria-label={`Delete ${inv.title}`}
                        className="min-h-[38px] min-w-[38px] rounded-full text-[#8C5B5B] hover:bg-red-50 hover:text-red-700 inline-flex items-center justify-center cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {shareTarget && (
        <ShareModal
          invitation={shareTarget}
          open={Boolean(shareTarget)}
          onClose={() => setShareTarget(null)}
        />
      )}
    </div>
  );
}
