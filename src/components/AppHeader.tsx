"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Plus, Sparkles } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AppHeader({
  userName,
  userEmail,
  compact = false,
}: {
  userName?: string;
  userEmail?: string;
  compact?: boolean;
}) {
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      await fetch("/api/auth/demo", { method: "DELETE" });
    }
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7DDD2] bg-[#FBF7F2]/92 backdrop-blur-md">
      <div className={`mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 ${compact ? "max-w-[1600px]" : "max-w-6xl"}`}>
        <Link href="/dashboard" className="flex items-center gap-2.5 min-h-[44px] focus:outline-none">
          <span className="w-8 h-8 rounded-full bg-[#5E1722] text-[#E4C272] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <span className="font-royal-display text-xl font-bold tracking-tight text-[#2B1418] block">
              Utsav
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          {(userName || userEmail) && (
            <span className="hidden md:inline-block text-xs font-medium text-[#4E3F39] px-2 truncate max-w-[180px]">
              {userName || userEmail}
            </span>
          )}
          <Link
            href="/dashboard/new"
            className="min-h-[40px] px-3.5 rounded-full bg-[#5E1722] text-[#FBF5E9] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#491019] transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Invite</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            aria-label="Sign out"
            className="min-h-[40px] min-w-[40px] rounded-full border border-[#D8CBBF] text-[#4E3F39] inline-flex items-center justify-center hover:bg-[#EFE7DE] transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </header>
  );
}
