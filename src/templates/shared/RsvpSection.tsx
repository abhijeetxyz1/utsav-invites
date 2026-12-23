"use client";

import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { useRef, useState } from "react";
import type { InvitationData, RsvpStatus } from "@/lib/schema";
import { buildWhatsAppRsvpUrl, cn } from "@/lib/utils";

interface RsvpSectionProps {
  invitation: InvitationData;
  guestGreeting?: string | null;
  isPreview?: boolean;
  cardClassName?: string;
  primaryButtonClassName?: string;
  secondaryButtonClassName?: string;
  inputClassName?: string;
  headingClassName?: string;
}

export function RsvpSection({
  invitation,
  guestGreeting,
  isPreview = false,
  cardClassName = "bg-white border border-black/10 rounded-2xl p-5",
  primaryButtonClassName = "bg-[#1f7a49] text-white hover:opacity-95",
  secondaryButtonClassName = "bg-[#4A0E17] text-[#FBF5E9] hover:opacity-95",
  inputClassName = "w-full min-h-[44px] rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-current/40",
  headingClassName = "text-2xl font-semibold",
}: RsvpSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [guestName, setGuestName] = useState(guestGreeting || "");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<RsvpStatus>("yes");
  const [guestCount, setGuestCount] = useState(2);
  const [eventsAttending, setEventsAttending] = useState<string[]>(
    invitation.events.map((e) => e.name)
  );
  const [dietaryNote, setDietaryNote] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const waUrl = buildWhatsAppRsvpUrl(
    invitation,
    guestName || guestGreeting || "your guest"
  );

  const toggleEvent = (name: string) => {
    setEventsAttending((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!guestName.trim()) {
      setError("Please share your name so the hosts know who is responding.");
      return;
    }
    if (isPreview) {
      setSubmitted(true);
      requestAnimationFrame(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`/api/public/${encodeURIComponent(invitation.slug)}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: guestName.trim(),
          phone: phone.trim(),
          attending,
          guestCount: attending === "no" ? 1 : guestCount,
          eventsAttending: attending === "no" ? [] : eventsAttending,
          dietaryNote: dietaryNote.trim(),
          message: message.trim(),
          guestSlug: guestGreeting ? guestGreeting.replace(/\s+/g, "-") : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your RSVP. Please try again.");
      } else {
        setSubmitted(true);
        requestAnimationFrame(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
    } catch {
      setError("Network error while sending RSVP. Please try WhatsApp below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={cn("space-y-4", cardClassName)}>
      <div className="text-center space-y-2">
        <h3 className={headingClassName}>Confirm Your Presence</h3>
        <p className="text-sm opacity-80 leading-relaxed">
          Tap below to RSVP on WhatsApp instantly, or send your response directly to the family.
        </p>
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "min-h-[48px] w-full rounded-full px-5 py-3 font-medium text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] shadow-sm",
            primaryButtonClassName
          )}
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>RSVP on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setSubmitted(false);
          }}
          className={cn(
            "min-h-[48px] w-full rounded-full px-5 py-3 font-medium text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer",
            secondaryButtonClassName
          )}
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>{showForm ? "Hide RSVP Form" : "Respond In App"}</span>
        </button>
      </div>

      {showForm && (
        <div className="pt-4 border-t border-current/15">
          {submitted ? (
            <div ref={statusRef} className="text-center py-5 space-y-2" role="status" aria-live="polite">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600" />
              <p className="font-semibold text-base">Thank you, {guestName}!</p>
              <p className="text-sm opacity-80">
                {isPreview
                  ? "Preview mode: your RSVP looks great (nothing saved)."
                  : "Your RSVP has been saved for the couple and both families."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
              <div>
                <label htmlFor={`rsvp-name-${invitation.id}`} className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                  Your Name *
                </label>
                <input
                  id={`rsvp-name-${invitation.id}`}
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Sharma Family"
                  className={inputClassName}
                />
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                  Will you join us?
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "yes", label: "Joyfully Yes" },
                      { id: "maybe", label: "Maybe" },
                      { id: "no", label: "Regrets" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAttending(opt.id)}
                      className={cn(
                        "min-h-[44px] rounded-xl px-2 text-xs font-medium border transition cursor-pointer",
                        attending === opt.id
                          ? "bg-current/15 border-current font-semibold"
                          : "border-current/20 opacity-75 hover:opacity-100"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {attending !== "no" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor={`rsvp-count-${invitation.id}`} className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                        Guests
                      </label>
                      <select
                        id={`rsvp-count-${invitation.id}`}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className={inputClassName}
                      >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`rsvp-phone-${invitation.id}`} className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                        Phone
                      </label>
                      <input
                        id={`rsvp-phone-${invitation.id}`}
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91..."
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  {invitation.events.length > 0 && (
                    <div>
                      <span className="block text-xs font-medium uppercase tracking-wider mb-2 opacity-85">
                        Events You&apos;ll Attend
                      </span>
                      <div className="space-y-1.5">
                        {invitation.events.map((ev) => {
                          const checked = eventsAttending.includes(ev.name);
                          return (
                            <label
                              key={ev.id}
                              className="flex items-center gap-2.5 min-h-[38px] text-sm cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(ev.name)}
                                className="w-4 h-4 rounded accent-current"
                              />
                              <span className="opacity-90">{ev.name}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor={`rsvp-diet-${invitation.id}`} className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                      Dietary Preference (optional)
                    </label>
                    <input
                      id={`rsvp-diet-${invitation.id}`}
                      type="text"
                      value={dietaryNote}
                      onChange={(e) => setDietaryNote(e.target.value)}
                      placeholder="Vegetarian, Jain, Gluten-free..."
                      className={inputClassName}
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor={`rsvp-msg-${invitation.id}`} className="block text-xs font-medium uppercase tracking-wider mb-1.5 opacity-85">
                  Wishes for the Couple (optional)
                </label>
                <textarea
                  id={`rsvp-msg-${invitation.id}`}
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a warm blessing or note..."
                  className={cn(inputClassName, "min-h-[76px] resize-none")}
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600 bg-red-50 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={cn(
                  "min-h-[48px] w-full rounded-full px-5 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-60 cursor-pointer",
                  secondaryButtonClassName
                )}
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Submit RSVP</span>
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
