"use client";

import { Music2, Pause, Play, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MusicPlayerProps {
  src?: string;
  title?: string;
  autoPlaySignal?: boolean;
  disabled?: boolean;
  className?: string;
}

export function MusicPlayer({
  src,
  title = "Background Music",
  autoPlaySignal = false,
  disabled = false,
  className = "bg-[#4A0E17] text-[#FBF5E9] border-[#C9A24B]/60",
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    setPlaying(false);
  }, [src]);

  useEffect(() => {
    if (!autoPlaySignal || !src || disabled || !audioRef.current) return;
    const el = audioRef.current;
    el.volume = 0.45;
    el.play()
      .then(() => setPlaying(true))
      .catch(() => {
        // Mobile browsers may block autoplay until explicit tap on the audio control
        setPlaying(false);
      });
  }, [autoPlaySignal, src, disabled]);

  if (!src) return null;

  const toggle = async () => {
    const el = audioRef.current;
    if (!el || hasError) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      try {
        el.volume = 0.45;
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onError={() => {
          setHasError(true);
          setPlaying(false);
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        title={playing ? `Pause ${title}` : `Play ${title}`}
        className={cn(
          disabled ? "hidden" : "fixed right-4 bottom-safe z-40",
          "h-12 px-3.5 rounded-full border shadow-xl backdrop-blur-md flex items-center gap-2 transition active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer",
          className
        )}
      >
        {hasError ? (
          <VolumeX className="w-4 h-4 opacity-70" />
        ) : playing ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
        <span className="text-xs font-medium tracking-wide max-w-[100px] truncate hidden sm:inline">
          {playing ? "Playing" : title}
        </span>
        {!hasError && (
          <Music2 className={cn("w-3.5 h-3.5 sm:hidden", playing && "animate-pulse")} />
        )}
      </button>
    </>
  );
}
