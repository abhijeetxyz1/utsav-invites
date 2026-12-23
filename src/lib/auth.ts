import { cookies } from "next/headers";
import type { DemoUser } from "./schema";
import { DEMO_USER } from "./repository/seed";
import { isSupabaseConfigured } from "./utils";
import { createSupabaseServerClient } from "./supabase/server";

export const DEMO_SESSION_COOKIE = "utsav_demo_user";

export async function getCurrentUser(): Promise<DemoUser | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return null;
    return {
      id: data.user.id,
      email: data.user.email ?? "",
      fullName:
        (data.user.user_metadata?.full_name as string) ||
        (data.user.user_metadata?.name as string) ||
        data.user.email?.split("@")[0] ||
        "Host",
      avatarUrl: data.user.user_metadata?.avatar_url as string | undefined,
    };
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(DEMO_SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as DemoUser;
    if (parsed?.id && parsed?.email) return parsed;
    return null;
  } catch {
    return null;
  }
}

export async function getOrDemoUser(): Promise<DemoUser> {
  const user = await getCurrentUser();
  if (user) return user;
  if (!isSupabaseConfigured()) return DEMO_USER;
  throw new Error("Unauthorized");
}

export function serializeDemoUser(user: DemoUser): string {
  return encodeURIComponent(JSON.stringify(user));
}
