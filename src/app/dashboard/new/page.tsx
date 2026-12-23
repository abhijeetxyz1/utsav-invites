import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { NewInviteClient } from "@/components/NewInviteClient";
import { getOrDemoUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function NewInvitePage() {
  let user;
  try {
    user = await getOrDemoUser();
  } catch {
    redirect("/login");
  }
  return (
    <div className="min-h-dvh bg-[#FBF7F2] text-[#1C1614]">
      <AppHeader userName={user.fullName} userEmail={user.email} />
      <NewInviteClient />
    </div>
  );
}
