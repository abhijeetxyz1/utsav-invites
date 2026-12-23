"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Eye, EyeOff, Loader2, Mail, Sparkles } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function AuthFormInner({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") || "/dashboard";
  const nextPath = rawNext.startsWith("/") ? rawNext : "/dashboard";

  const supabase = createSupabaseBrowserClient();
  const isDemo = !supabase;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(isDemo ? "studio@utsav.app" : "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [magicMode, setMagicMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      if (isDemo) {
        const res = await fetch("/api/auth/demo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim() || "studio@utsav.app",
            fullName: fullName.trim() || "WEDDIT",
          }),
        });
        if (!res.ok) throw new Error("Demo sign-in failed");
        router.push(nextPath);
        router.refresh();
        return;
      }

      if (magicMode) {
        const { error: otpErr } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: {
            emailRedirectTo: `${window.location.origin}/api/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (otpErr) throw otpErr;
        setInfo("Magic sign-in link sent! Check your email inbox.");
        return;
      }

      if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() || email.trim().split("@")[0] },
            emailRedirectTo: `${window.location.origin}/api/auth/callback?next=${encodeURIComponent(nextPath)}`,
          },
        });
        if (err) throw err;
        if (data.session) {
          router.push(nextPath);
          router.refresh();
        } else {
          setInfo("Account created! Please check your email inbox to confirm your address.");
        }
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (err) throw err;
        router.push(nextPath);
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (!supabase) return;
    setError("");
    const { error: oauthErr } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });
    if (oauthErr) setError(oauthErr.message);
  };

  return (
    <main className="min-h-dvh bg-[#FBF7F2] text-[#1C1614] flex flex-col items-center justify-center px-5 py-10">
      <Link href="/" className="flex items-center gap-2.5 mb-8">
        <span className="w-9 h-9 rounded-full bg-[#5E1722] text-[#E4C272] flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </span>
        <span className="font-royal-display text-2xl font-bold text-[#2B1418]">Utsav</span>
      </Link>

      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E7DDD2] shadow-[0_16px_50px_rgba(43,20,24,0.08)] p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="font-royal-display text-3xl font-semibold">
            {magicMode
              ? "Email Magic Link"
              : mode === "login"
                ? "Welcome back"
                : "Create your studio"}
          </h1>
          <p className="text-sm text-[#6B5A52]">
            {isDemo
              ? "Running in local demo mode — sign in directly to edit, customize, and publish."
              : magicMode
                ? "We'll email you a one-tap link to sign in without a password."
                : mode === "login"
                  ? "Sign in to edit invitations, view RSVPs, and share links."
                  : "Design your animated wedding invitation in minutes."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && !magicMode && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C504B] mb-1.5">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Vaibhav Malhotra"
                className="w-full min-h-[46px] rounded-xl border border-[#D8CBBF] bg-[#FFFDFA] px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C504B] mb-1.5">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="couple@example.com"
              className="w-full min-h-[46px] rounded-xl border border-[#D8CBBF] bg-[#FFFDFA] px-3.5 text-base focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
            />
          </div>

          {!isDemo && !magicMode && (
            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold uppercase tracking-wider text-[#5C504B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[46px] rounded-xl border border-[#D8CBBF] bg-[#FFFDFA] pl-3.5 pr-11 text-base focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-[#6B5A52] hover:bg-[#F3ECE4] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}
          {info && (
            <p role="status" className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="min-h-[48px] w-full rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#491019] transition disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>
              {isDemo
                ? "Enter Demo Studio"
                : magicMode
                  ? "Send Magic Link"
                  : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
            </span>
          </button>
        </form>

        {!isDemo && (
          <>
            <div className="relative flex items-center py-1">
              <div className="grow border-t border-[#E7DDD2]" />
              <span className="px-3 text-xs text-[#8C7A70]">or</span>
              <div className="grow border-t border-[#E7DDD2]" />
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleGoogle}
                className="min-h-[46px] w-full rounded-full border border-[#D8CBBF] text-sm font-medium text-[#2B1418] hover:bg-[#F5EEE5] transition cursor-pointer flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMagicMode((m) => !m);
                  setError("");
                  setInfo("");
                }}
                className="min-h-[42px] w-full rounded-full text-xs font-medium text-[#5E1722] hover:bg-[#5E1722]/6 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{magicMode ? "Use password instead" : "Sign in with email magic link"}</span>
              </button>
            </div>
          </>
        )}

        <p className="text-center text-xs text-[#6B5A52]">
          {mode === "login" ? (
            <>
              New here?{" "}
              <Link href="/signup" className="font-semibold text-[#5E1722] underline underline-offset-2">
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#5E1722] underline underline-offset-2">
                Sign in
              </Link>
            </>
          )}
        </p>
      </div>
    </main>
  );
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#FBF7F2]" />}>
      <AuthFormInner mode={mode} />
    </Suspense>
  );
}
