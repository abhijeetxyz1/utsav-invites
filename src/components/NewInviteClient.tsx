"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, Loader2, Sparkles } from "lucide-react";
import type { TemplateId } from "@/lib/schema";
import { TEMPLATE_METAS } from "@/templates/registry";
import { cn } from "@/lib/utils";

export function NewInviteClient() {
  const router = useRouter();
  const [selected, setSelected] = useState<TemplateId>("royal-maroon");
  const [title, setTitle] = useState("Aarav & Mira Invitation");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId: selected, title: title.trim() || "Wedding Invitation" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create invitation.");
        return;
      }
      router.push(`/dashboard/editor/${data.invitation.id}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="space-y-2">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E1722] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to dashboard
        </Link>
        <h1 className="font-royal-display text-4xl font-semibold text-[#1C1614]">
          Choose a starting template
        </h1>
        <p className="text-sm text-[#6B5A52]">
          You can switch templates at any time inside the live editor without re-entering a single detail.
        </p>
      </div>

      <form onSubmit={handleCreate} className="space-y-7">
        <div className="max-w-md space-y-1.5">
          <label htmlFor="invite-title" className="block text-xs font-semibold uppercase tracking-wider text-[#5C504B]">
            Invitation Title
          </label>
          <input
            id="invite-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Vaibhav & Khushi Invitation"
            className="w-full min-h-[48px] rounded-xl border border-[#D8CBBF] bg-white px-4 text-base focus:outline-none focus:ring-2 focus:ring-[#5E1722]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATE_METAS.map((tpl) => {
            const active = selected === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelected(tpl.id)}
                className={cn(
                  "text-left rounded-3xl overflow-hidden bg-white border-2 transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E1722]",
                  active
                    ? "border-[#5E1722] shadow-[0_12px_36px_rgba(94,23,34,0.16)]"
                    : "border-[#E7DDD2] hover:border-[#C9B9AA]"
                )}
              >
                <div className="relative h-48 bg-[#2B1418]">
                  <Image
                    src={tpl.previewImage}
                    alt={tpl.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-[#1C1614]">
                    {tpl.badge}
                  </span>
                  {active && (
                    <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#5E1722] text-[#FBF5E9] flex items-center justify-center shadow">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                    {tpl.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded-full border border-white/80 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <h2 className="font-royal-display text-2xl font-semibold text-[#1C1614]">
                    {tpl.name}
                  </h2>
                  <p className="text-xs font-medium text-[#5E1722]">{tpl.tagline}</p>
                  <p className="text-xs text-[#6B5A52] leading-relaxed pt-1">{tpl.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 max-w-md">
            {error}
          </p>
        )}

        <div className="sticky bottom-4 z-20 flex justify-end">
          <button
            type="submit"
            disabled={creating}
            className="min-h-[52px] px-7 rounded-full bg-[#5E1722] text-[#FBF5E9] text-sm font-semibold inline-flex items-center gap-2 shadow-xl hover:bg-[#491019] transition disabled:opacity-60 cursor-pointer"
          >
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Open Live Editor</span>
          </button>
        </div>
      </form>
    </main>
  );
}
