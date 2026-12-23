"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface IntroOverlayProps {
  opened: boolean;
  onOpen: () => void;
  style?: "curtain" | "envelope" | "minimal";
  first: string;
  second: string;
  subtitle?: string;
  guestGreeting?: string | null;
  contained?: boolean;
  panelClassName?: string;
  accentColor?: string;
  textClassName?: string;
  sealClassName?: string;
  eyebrow?: string;
  buttonLabel?: string;
}

export function IntroOverlay({
  opened,
  onOpen,
  style = "curtain",
  first,
  second,
  subtitle,
  guestGreeting,
  contained = false,
  panelClassName = "bg-[#4A0E17] text-[#FBF5E9]",
  accentColor = "#C9A24B",
  textClassName = "font-royal-display",
  sealClassName = "bg-[#C9A24B] text-[#35080F]",
  eyebrow = "Wedding Invitation",
  buttonLabel = "Tap to Open",
}: IntroOverlayProps) {
  const prefersReduced = useReducedMotion();

  const positionClass = contained ? "absolute inset-0 z-50" : "fixed inset-0 z-50";

  // Apply text color explicitly to the center content so it never inherits dark body ink
  const textColorMatch = panelClassName.match(/\btext-\[[^\]]+\]|\btext-white\b|\btext-black\b/);
  const resolvedTextColor = textColorMatch ? textColorMatch[0] : "text-white";

  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={cn(positionClass, "flex items-center justify-center overflow-hidden")}
          role="dialog"
          aria-modal="true"
          aria-label={`Open invitation for ${first} and ${second}`}
        >
          {style === "curtain" && (
            <>
              <motion.div
                exit={prefersReduced ? undefined : { x: "-100%" }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                className={cn("absolute inset-y-0 left-0 w-1/2 z-0", panelClassName)}
              />
              <motion.div
                exit={prefersReduced ? undefined : { x: "100%" }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                className={cn("absolute inset-y-0 right-0 w-1/2 z-0", panelClassName)}
              />
              {/* Feathered gold seam above and below center crest (never cuts across typography) */}
              <motion.div
                aria-hidden="true"
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-px w-px z-10"
                style={{
                  background: `linear-gradient(to bottom, ${accentColor}88 0%, ${accentColor}33 15%, transparent 28%, transparent 72%, ${accentColor}33 85%, ${accentColor}88 100%)`,
                }}
              />
            </>
          )}

          {style === "envelope" && (
            <motion.div
              exit={prefersReduced ? undefined : { y: "-100%", opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={cn("absolute inset-0 z-0", panelClassName)}
            >
              <div
                className="absolute inset-x-0 top-0 h-[44%] border-b opacity-35"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  backgroundColor: accentColor,
                  borderColor: accentColor,
                }}
              />
            </motion.div>
          )}

          {style === "minimal" && (
            <motion.div
              exit={prefersReduced ? undefined : { opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={cn("absolute inset-0 z-0", panelClassName)}
            />
          )}

          {/* Center invitation crest & CTA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.55 }}
            className={cn("relative z-20 text-center px-6 py-8 max-w-sm w-full", resolvedTextColor)}
            style={{ zIndex: 20 }}
          >
            <p
              className="text-[11px] uppercase tracking-[0.28em] opacity-90 mb-3 font-medium"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </p>

            {guestGreeting && (
              <div
                className="mb-5 px-4 py-2 rounded-full border inline-block text-sm font-medium bg-white/5"
                style={{ borderColor: `${accentColor}88` }}
              >
                Dear {guestGreeting}
              </div>
            )}

            <h1 className={cn("text-4xl sm:text-5xl leading-[1.08] mb-2", textClassName)}>
              {first}
              <span className="block text-xl italic opacity-85 my-1.5" style={{ color: accentColor }}>
                &amp;
              </span>
              {second}
            </h1>

            {subtitle && <p className="text-xs tracking-[0.16em] uppercase opacity-80 mt-3 mb-8">{subtitle}</p>}

            <button
              type="button"
              onClick={onOpen}
              className={cn(
                "mx-auto min-h-[52px] px-7 rounded-full font-semibold text-sm tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 shadow-2xl transition hover:scale-[1.03] active:scale-[0.97] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                sealClassName
              )}
            >
              <MailOpen className="w-4 h-4" />
              <span>{buttonLabel}</span>
            </button>

            <p className="text-[11px] opacity-70 mt-4">Tap to reveal details &amp; music</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
