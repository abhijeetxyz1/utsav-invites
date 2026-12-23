"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface GalleryCarouselProps {
  images: GalleryImage[];
  frameClassName?: string;
  buttonClassName?: string;
  activeDotClassName?: string;
  dotClassName?: string;
  captionClassName?: string;
}

export function GalleryCarousel({
  images,
  frameClassName = "rounded-2xl overflow-hidden border border-black/10",
  buttonClassName = "bg-white/90 text-neutral-900 hover:bg-white shadow-md",
  activeDotClassName = "bg-current w-6",
  dotClassName = "bg-current/30 w-2",
  captionClassName = "text-sm opacity-80 mt-3 text-center",
}: GalleryCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sorted = [...images].sort((a, b) => a.sortOrder - b.sortOrder);

  const scrollTo = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el || sorted.length === 0) return;
      const wrapped = (index + sorted.length) % sorted.length;
      const child = el.children[wrapped] as HTMLElement | undefined;
      if (child) {
        el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
        setActiveIndex(wrapped);
      }
    },
    [sorted.length]
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = el.clientWidth || 1;
        const idx = Math.round(el.scrollLeft / width);
        if (idx >= 0 && idx < sorted.length) {
          setActiveIndex(idx);
        }
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sorted.length]);

  if (sorted.length === 0) return null;

  return (
    <div
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Couple photo gallery"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollTo(activeIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollTo(activeIndex + 1);
        }
      }}
    >
      <div className={cn("relative", frameClassName)}>
        <div
          ref={scrollerRef}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {sorted.map((img, i) => (
            <div key={img.id} className="relative w-full shrink-0 snap-center aspect-[4/3] bg-black/5">
              <Image
                src={img.imageUrl}
                alt={img.altText || img.caption || `Wedding photo ${i + 1}`}
                fill
                sizes="(max-width: 640px) 92vw, 480px"
                loading="lazy"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {sorted.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => scrollTo(activeIndex - 1)}
              aria-label="Previous photo"
              className={cn(
                "absolute left-2.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                buttonClassName
              )}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(activeIndex + 1)}
              aria-label="Next photo"
              className={cn(
                "absolute right-2.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                buttonClassName
              )}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <span className="sr-only" aria-live="polite">
              Photo {activeIndex + 1} of {sorted.length}
            </span>
          </>
        )}
      </div>

      {sorted[activeIndex]?.caption && (
        <p className={captionClassName}>{sorted[activeIndex].caption}</p>
      )}

      {sorted.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              type="button"
              aria-label={`View photo ${i + 1}`}
              aria-current={i === activeIndex ? "true" : undefined}
              onClick={() => scrollTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                i === activeIndex ? activeDotClassName : dotClassName
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
