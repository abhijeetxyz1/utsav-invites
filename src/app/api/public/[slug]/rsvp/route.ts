import { NextRequest, NextResponse } from "next/server";
import { createRsvp, getPublicInvitationBySlug } from "@/lib/repository";
import { rsvpCreateSchema } from "@/lib/schema";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const invitation = await getPublicInvitationBySlug(slug);
  if (!invitation) {
    return NextResponse.json({ error: "Published invitation not found." }, { status: 404 });
  }
  const body = await req.json().catch(() => ({}));
  const parsed = rsvpCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your RSVP details.", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const record = await createRsvp(invitation.id, parsed.data);
  return NextResponse.json({ rsvp: record }, { status: 201 });
}
