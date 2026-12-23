import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { DashboardClient } from "@/components/DashboardClient";
import { getOrDemoUser } from "@/lib/auth";
import { listUserInvitations } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let user;
  try {
    user = await getOrDemoUser();
  } catch {
    redirect("/login");
  }
  const invitations = await listUserInvitations(user.id);

  return (
    <div className="min-h-dvh bg-[#FBF7F2] text-[#1C1614]">
      <AppHeader userName={user.fullName} userEmail={user.email} />
      <DashboardClient initialInvitations={invitations} />
    </div>
  );
}
