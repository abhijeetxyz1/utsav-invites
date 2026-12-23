import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getPublicInvitationBySlug, recordInvitationView } from "@/lib/repository";

function detectDevice(ua: string): "mobile" | "tablet" | "desktop" | "unknown" {
  const lower = ua.toLowerCase();
  if (/ipad|tablet/.test(lower)) return "tablet";
  if (/mobi|android|iphone/.test(lower)) return "mobile";
  if (lower.includes("mozilla")) return "desktop";
  return "unknown";
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const invitation = await getPublicInvitationBySlug(slug);
  if (!invitation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const body = await req.json().catch(() => ({}));
  const ua = req.headers.get("user-agent") || "";
  const sessionKey = typeof body.sessionId === "string" ? body.sessionId : `${req.headers.get("x-forwarded-for") || "local"}:${ua}`;
  const sessionHash = crypto.createHash("sha256").update(sessionKey).digest("hex").slice(0, 16);
  const views = await recordInvitationView(invitation.id, {
    guestSlug: typeof body.guestSlug === "string" ? body.guestSlug.slice(0, 80) : undefined,
    deviceType: detectDevice(ua),
    referrer: (req.headers.get("referer") || "").slice(0, 200) || undefined,
    sessionHash,
  });
  return NextResponse.json({ views });
}
