"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export type RevealVariant =
  | "royal"
  | "floral"
  | "minimal"
  | "palace"
  | "beach"
  | "midnight";

const VARIANT_CONFIG: Record<
  RevealVariant,
  {
    initial: Record<string, number | string>;
    animate: Record<string, number | string>;
    transition: { duration: number; ease: [number, number, number, number] };
  }
> = {
  royal: {
    initial: { opacity: 0, y: 28, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
  floral: {
    initial: { opacity: 0, y: 22, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
  },
  minimal: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.58, ease: [0.16, 1, 0.3, 1] },
  },
  palace: {
    initial: { opacity: 0, y: 30, scale: 0.985 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.82, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  beach: {
    initial: { opacity: 0, x: -16, y: 18 },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
  midnight: {
    initial: { opacity: 0, y: 24, scale: 0.94 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export function Reveal({
  children,
  variant = "royal",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const cfg = VARIANT_CONFIG[variant];

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={cfg.initial}
      whileInView={cfg.animate}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...cfg.transition, delay }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = "",
  distance = 22,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={prefersReduced ? undefined : { y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
