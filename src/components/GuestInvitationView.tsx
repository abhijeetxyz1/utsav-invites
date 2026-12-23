"use client";

import type { InvitationData } from "@/lib/schema";
import { getTemplateComponent } from "@/templates/registry";
import { ViewBeacon } from "@/templates/shared/ViewBeacon";

export function GuestInvitationView({
  invitation,
  guestGreeting,
  isPreview = false,
  skipIntro = false,
}: {
  invitation: InvitationData;
  guestGreeting?: string | null;
  isPreview?: boolean;
  skipIntro?: boolean;
}) {
  const TemplateComponent = getTemplateComponent(invitation.templateId);
  return (
    <>
      {!isPreview && (
        <ViewBeacon
          slug={invitation.slug}
          guestSlug={guestGreeting ? guestGreeting.replace(/\s+/g, "-") : undefined}
        />
      )}
      <TemplateComponent
        invitation={invitation}
        guestGreeting={guestGreeting}
        isPreview={isPreview}
        skipIntro={skipIntro}
      />
    </>
  );
}
