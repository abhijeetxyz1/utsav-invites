import { notFound, redirect } from "next/navigation";
import { EditorClient } from "@/components/EditorClient";
import { getOrDemoUser } from "@/lib/auth";
import { getInvitationById } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function EditorPage({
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

  return <EditorClient initialInvitation={invitation} />;
}
