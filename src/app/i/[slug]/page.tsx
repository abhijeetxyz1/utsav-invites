import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuestInvitationView } from "@/components/GuestInvitationView";
import { getCurrentUser } from "@/lib/auth";
import { getPublicInvitationBySlug } from "@/lib/repository";
import { formatGuestGreeting, getAppBaseUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ guest?: string; preview?: string; template?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const user = await getCurrentUser();
  const invitation = await getPublicInvitationBySlug(slug, {
    allowDraftForUserId: user?.id,
  });

  if (!invitation) {
    return {
      title: "Invitation Not Found",
      description: "This wedding invitation is unavailable or has been unpublished.",
    };
  }

  const guest = formatGuestGreeting(sp.guest);
  const title = guest ? `${invitation.title} — For ${guest}` : invitation.title;
  const description =
    invitation.ogDescription ||
    `Join us in celebrating ${invitation.couple.groom.firstName} & ${invitation.couple.bride.firstName}.`;
  const baseUrl = getAppBaseUrl();
  const url = `${baseUrl}/i/${invitation.slug}`;
  const coverImage = invitation.coverImageUrl?.startsWith("http")
    ? invitation.coverImageUrl
    : `${baseUrl}/i/${invitation.slug}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Utsav",
      type: "website",
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: invitation.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [coverImage],
    },
  };
}

export default async function PublicInvitationPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const user = await getCurrentUser();
  const invitation = await getPublicInvitationBySlug(slug, {
    allowDraftForUserId: user?.id,
  });

  if (!invitation) {
    notFound();
  }

  const guestGreeting = formatGuestGreeting(sp.guest);
  const isDraftPreview = invitation.status !== "published";
  const validTemplates = [
    "royal-maroon",
    "floral-pastel",
    "modern-minimal",
    "rajasthani-palace",
    "beach-destination",
    "midnight-sangeet",
  ];
  const displayInvitation =
    sp.template && validTemplates.includes(sp.template)
      ? { ...invitation, templateId: sp.template as typeof invitation.templateId }
      : invitation;

  return (
    <>
      {isDraftPreview && (
        <div className="bg-amber-100 text-amber-950 text-xs font-medium px-4 py-2 text-center border-b border-amber-300">
          Draft preview — publish this invitation from your dashboard so guests can open it.
        </div>
      )}
      <GuestInvitationView
        invitation={displayInvitation}
        guestGreeting={guestGreeting}
        isPreview={false}
        skipIntro={sp.preview === "open"}
      />
    </>
  );
}
