import { NextRequest, NextResponse } from "next/server";
import { DEMO_SESSION_COOKIE, serializeDemoUser } from "@/lib/auth";
import { DEMO_USER } from "@/lib/repository/seed";
import { isSupabaseConfigured } from "@/lib/utils";

export async function POST(req: NextRequest) {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Demo login is disabled when Supabase Auth is configured." },
      { status: 400 }
    );
  }
  const body = await req.json().catch(() => ({}));
  const email = typeof body.email === "string" && body.email.trim() ? body.email.trim() : DEMO_USER.email;
  const fullName =
    typeof body.fullName === "string" && body.fullName.trim() ? body.fullName.trim() : DEMO_USER.fullName;

  const user = { id: DEMO_USER.id, email, fullName };
  const res = NextResponse.json({ user });
  res.cookies.set(DEMO_SESSION_COOKIE, serializeDemoUser(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(DEMO_SESSION_COOKIE);
  return res;
}
