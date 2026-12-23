"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  QrCode,
  Sparkles,
  X,
} from "lucide-react";
import type { InvitationData } from "@/lib/schema";
import { buildWhatsAppShareUrl, cn, getAppBaseUrl, slugify } from "@/lib/utils";

interface ShareModalProps {
  invitation: InvitationData;
  open: boolean;
  onClose: () => void;
}

export function ShareModal({ invitation, open, onClose }: ShareModalProps) {
  const [guestName, setGuestName] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    setOrigin(getAppBaseUrl());
  }, []);

  const guestParam = guestName.trim() ? slugify(guestName.trim()) : "";
  const baseInviteUrl = `${origin}/i/${invitation.slug}`;
  const fullShareUrl = guestParam
    ? `${baseInviteUrl}?guest=${encodeURIComponent(guestName.trim().replace(/\s+/g, "-"))}`
    : baseInviteUrl;

  useEffect(() => {
    if (!open) return;
    QRCode.toDataURL(fullShareUrl, {
      width: 512,
      margin: 2,
      color: { dark: "#2B1418", light: "#FFFFFF" },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [open, fullShareUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Fallback
    }
  };

  const downloadQrPng = () => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = `${invitation.slug}${guestParam ? `-${guestParam}` : ""}-qr.png`;
    a.click();
  };

  const downloadQrSvg = async () => {
    const svg = await QRCode.toString(fullShareUrl, {
      type: "svg",
      margin: 2,
      color: { dark: "#2B1418", light: "#FFFFFF" },
    });
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${invitation.slug}-qr.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share invitation"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FFFDF9] border border-[#E7DDD2] shadow-2xl p-5 sm:p-6 space-y-5 max-h-[92dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5E1722] font-semibold">
              Share &amp; QR Code
            </p>
            <h2 className="font-royal-display text-2xl font-semibold text-[#1C1614] mt-0.5">
              {invitation.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="w-10 h-10 rounded-full border border-[#DFD4C8] flex items-center justify-center text-[#5C504B] hover:bg-[#F3ECE4] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status warning if not published */}
        {invitation.status !== "published" && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900">
            This invitation is currently <strong>{invitation.status}</strong>. Publish it so guests can open the link without signing in.
          </div>
        )}

        {/* Personalized Guest Link */}
        <div className="space-y-2">
          <label htmlFor="guest-personalize" className="flex items-center gap-1.5 text-xs font-semibold text-[#3C2F2B]">
            <Sparkles className="w-3.5 h-3.5 text-[#B98E38]" />
            Personalize for a Guest or Family (optional)
          </label>
          <input
            id="guest-personalize"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g. Sharma Family"
            className="w-full min-h-[44px] rounded-xl border border-[#D8CBBF] bg-white px-3.5 text-base text-[#1C1614] placeholder:text-[#9A8C83] focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
          />
          {guestName.trim() && (
            <p className="text-[11px] text-[#6B5A52]">
              Cover will greet them as: <strong>Dear {guestName.trim()}</strong>
            </p>
          )}
        </div>

        {/* Link display & Copy */}
        <div className="rounded-2xl bg-[#F6EFE6] border border-[#E3D7C9] p-3 flex items-center gap-2">
          <span className="text-xs text-[#3C2F2B] truncate flex-1 font-mono">{fullShareUrl}</span>
          <button
            type="button"
            onClick={() => copyText(fullShareUrl, "main")}
            className={cn(
              "shrink-0 min-h-[38px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer",
              copiedKey === "main"
                ? "bg-emerald-700 text-white"
                : "bg-[#5E1722] text-[#FBF5E9] hover:bg-[#491019]"
            )}
          >
            {copiedKey === "main" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedKey === "main" ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Primary Share Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={buildWhatsAppShareUrl(fullShareUrl, invitation.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] rounded-full bg-[#1B6B40] hover:bg-[#175935] text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </a>
          <a
            href={fullShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] rounded-full border border-[#5E1722]/30 text-[#5E1722] hover:bg-[#5E1722]/5 text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Guest Page</span>
          </a>
        </div>

        {/* QR Code Card */}
        <div className="rounded-2xl border border-[#E7DDD2] bg-white p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-32 h-32 rounded-xl border border-[#EEE5DA] bg-white flex items-center justify-center shrink-0 overflow-hidden">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrDataUrl} alt={`QR code for ${invitation.title}`} className="w-full h-full object-contain" />
            ) : (
              <QrCode className="w-10 h-10 text-[#9A8C83]" />
            )}
          </div>
          <div className="space-y-2.5 text-center sm:text-left flex-1">
            <div>
              <p className="text-sm font-semibold text-[#1C1614]">Print-Ready QR Code</p>
              <p className="text-xs text-[#6B5A52]">
                Perfect for physical wedding cards, welcome boards, and table tents.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              <button
                type="button"
                onClick={downloadQrPng}
                className="min-h-[40px] px-3.5 rounded-full bg-[#2B1418] text-[#FBF5E9] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90"
              >
                <Download className="w-3.5 h-3.5" /> PNG
              </button>
              <button
                type="button"
                onClick={downloadQrSvg}
                className="min-h-[40px] px-3.5 rounded-full border border-[#D8CBBF] text-[#3C2F2B] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#F5EEE5]"
              >
                <Download className="w-3.5 h-3.5" /> SVG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
