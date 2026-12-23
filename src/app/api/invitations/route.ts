import { NextRequest, NextResponse } from "next/server";
import { getOrDemoUser } from "@/lib/auth";
import { createInvitation, listUserInvitations } from "@/lib/repository";
import { TEMPLATE_IDS, type TemplateId } from "@/lib/schema";

export async function GET() {
  try {
    const user = await getOrDemoUser();
    const invitations = await listUserInvitations(user.id);
    return NextResponse.json({ invitations, user });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getOrDemoUser();
    const body = await req.json().catch(() => ({}));
    const rawTemplate = String(body.templateId || "royal-maroon");
    const templateId: TemplateId = TEMPLATE_IDS.includes(rawTemplate as TemplateId)
      ? (rawTemplate as TemplateId)
      : "royal-maroon";
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 120) : undefined;
    const invitation = await createInvitation({
      userId: user.id,
      templateId,
      title,
    });
    return NextResponse.json({ invitation }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Could not create invitation." }, { status: 500 });
  }
}
