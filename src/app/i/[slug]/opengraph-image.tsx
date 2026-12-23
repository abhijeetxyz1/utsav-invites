import { ImageResponse } from "next/og";
import { getPublicInvitationBySlug } from "@/lib/repository";
import { getTemplateMeta } from "@/templates/registry";
import { formatDisplayDate, getCoupleHeadline } from "@/lib/utils";

export const runtime = "nodejs";
export const alt = "Wedding Invitation Preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const invitation = await getPublicInvitationBySlug(slug);

  if (!invitation) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#4A0E17",
            color: "#FBF5E9",
            fontFamily: "serif",
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: "0.25em", color: "#D4AE57" }}>UTSAV</div>
          <div style={{ fontSize: 56, marginTop: 16 }}>Wedding Invitation</div>
        </div>
      ),
      { ...size }
    );
  }

  const meta = getTemplateMeta(invitation.templateId);
  const { first, second } = getCoupleHeadline(invitation.couple);
  const isLight = meta.id === "floral-pastel" || meta.id === "modern-minimal" || meta.id === "rajasthani-palace" || meta.id === "beach-destination";
  const fg = isLight ? meta.textHex : "#FFF7E6";
  const accent = meta.accentHex;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: meta.bgHex,
          color: fg,
          position: "relative",
          padding: 64,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: `2px solid ${accent}`,
            opacity: 0.65,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 40,
            border: `1px solid ${accent}`,
            opacity: 0.35,
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: accent,
            marginBottom: 24,
          }}
        >
          Wedding Invitation
        </div>

        <div
          style={{
            fontSize: 96,
            fontFamily: "serif",
            fontWeight: 600,
            lineHeight: 1.05,
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <span>{first}</span>
          <span style={{ color: accent, fontStyle: "italic", fontSize: 64 }}>&amp;</span>
          <span>{second}</span>
        </div>

        <div
          style={{
            width: 140,
            height: 2,
            background: accent,
            marginTop: 32,
            marginBottom: 28,
            opacity: 0.75,
          }}
        />

        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.08em",
            opacity: 0.88,
            textAlign: "center",
          }}
        >
          {invitation.couple.heroSubtitle || formatDisplayDate(invitation.weddingDate)}
        </div>

        <div
          style={{
            fontSize: 20,
            marginTop: 38,
            opacity: 0.6,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Made with Utsav
        </div>
      </div>
    ),
    { ...size }
  );
}
