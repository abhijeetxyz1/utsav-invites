import { NextRequest, NextResponse } from "next/server";
import { getOrDemoUser } from "@/lib/auth";
import { getInvitationById, listRsvps } from "@/lib/repository";
import { csvCell, slugify } from "@/lib/utils";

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
    const rsvps = await listRsvps(id);
    const headers = [
      "Guest Name",
      "Status",
      "Guest Count",
      "Phone",
      "Events Attending",
      "Dietary Note",
      "Message",
      "Guest Link Tag",
      "Submitted At",
    ];
    const rows = rsvps.map((r) => [
      csvCell(r.guestName),
      csvCell(r.attending.toUpperCase()),
      csvCell(r.guestCount),
      csvCell(r.phone || ""),
      csvCell(r.eventsAttending.join(" | ")),
      csvCell(r.dietaryNote || ""),
      csvCell(r.message || ""),
      csvCell(r.guestSlug || ""),
      csvCell(r.createdAt),
    ]);
    const csv = [headers.map(csvCell).join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const filename = `${slugify(invitation.slug)}-rsvps.csv`;
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
