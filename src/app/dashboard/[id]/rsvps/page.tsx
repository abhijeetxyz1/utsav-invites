import { notFound, redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { RsvpsClient } from "@/components/RsvpsClient";
import { getOrDemoUser } from "@/lib/auth";
import { getInvitationById, getViewAnalytics, listRsvps } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function RsvpsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let user;
  try {
    user = await getOrDemoUser();
  } catch {
    redirect("/login");
  }
  const invitation = await getInvitationById(id, user.id);
  if (!invitation) notFound();

  const [rsvps, views] = await Promise.all([listRsvps(id), getViewAnalytics(id)]);

  return (
    <div className="min-h-dvh bg-[#FBF7F2] text-[#1C1614]">
      <AppHeader userName={user.fullName} userEmail={user.email} />
      <RsvpsClient invitation={invitation} rsvps={rsvps} views={views} />
    </div>
  );
}
