"use client";

import { useEffect } from "react";

export function ViewBeacon({
  slug,
  guestSlug,
  disabled = false,
}: {
  slug: string;
  guestSlug?: string | null;
  disabled?: boolean;
}) {
  useEffect(() => {
    if (disabled || !slug) return;
    const key = `utsav_session_${slug}`;
    let sessionId = "";
    try {
      sessionId = window.sessionStorage.getItem(key) || "";
      if (!sessionId) {
        sessionId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        window.sessionStorage.setItem(key, sessionId);
      }
    } catch {
      sessionId = "";
    }
    const alreadySent = `utsav_viewed_${slug}`;
    try {
      if (window.sessionStorage.getItem(alreadySent)) return;
      window.sessionStorage.setItem(alreadySent, "1");
    } catch {
      // ignore storage failure
    }
    fetch(`/api/public/${encodeURIComponent(slug)}/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guestSlug: guestSlug || undefined,
        sessionId: sessionId || undefined,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [slug, guestSlug, disabled]);

  return null;
}
