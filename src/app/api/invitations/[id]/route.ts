import { NextRequest, NextResponse } from "next/server";
import { getOrDemoUser } from "@/lib/auth";
import { deleteInvitation, getInvitationById, updateInvitation } from "@/lib/repository";
import { invitationPatchSchema } from "@/lib/schema";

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
    return NextResponse.json({ invitation });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getOrDemoUser();
    const raw = await req.json();
    const parsed = invitationPatchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const updated = await updateInvitation(id, user.id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Invitation not found." }, { status: 404 });
    }
    return NextResponse.json({ invitation: updated });
  } catch (err) {
    if (err instanceof Error && err.message === "SLUG_TAKEN") {
      return NextResponse.json(
        { error: "That link slug is already in use. Please try another one." },
        { status: 409 }
      );
    }
    if (err instanceof Error && err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Could not update invitation." }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getOrDemoUser();
    const deleted = await deleteInvitation(id, user.id);
    if (!deleted) {
      return NextResponse.json({ error: "Invitation not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
