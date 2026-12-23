import { NextRequest, NextResponse } from "next/server";
import { getOrDemoUser } from "@/lib/auth";
import { getInvitationById, getViewAnalytics, listRsvps } from "@/lib/repository";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getOrDemoUser();
    const invitation = await getInvitationById(id, user.id);
    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found." }, { status: 404 });
    }
    const [rsvps, views] = await Promise.all([listRsvps(id), getViewAnalytics(id)]);
    return NextResponse.json({ invitation, rsvps, views });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
