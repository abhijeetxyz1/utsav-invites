"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: string;
  boxClassName?: string;
  numberClassName?: string;
  labelClassName?: string;
  dividerClassName?: string;
  celebratingText?: string;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calcTimeLeft(targetDate: string): TimeParts {
  const target = new Date(targetDate).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: !Number.isNaN(target) };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer({
  targetDate,
  boxClassName = "bg-white/10 border border-current/20 rounded-xl px-2 py-3",
  numberClassName = "text-2xl sm:text-3xl font-semibold tabular-nums leading-none",
  labelClassName = "text-[10px] uppercase tracking-[0.18em] opacity-75 mt-1.5",
  dividerClassName = "opacity-40 text-lg font-light",
  celebratingText = "The celebration is here!",
}: CountdownTimerProps) {
  const [time, setTime] = useState<TimeParts | null>(null);

  useEffect(() => {
    setTime(calcTimeLeft(targetDate));
    const timer = window.setInterval(() => {
      setTime(calcTimeLeft(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (!time) {
    return (
      <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto" aria-label="Loading countdown">
        {["Days", "Hours", "Mins", "Secs"].map((label) => (
          <div key={label} className={cn("text-center", boxClassName)}>
            <div className={numberClassName}>--</div>
            <div className={labelClassName}>{label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (time.isPast) {
    return (
      <div className={cn("text-center py-4 px-5 rounded-2xl max-w-xs mx-auto", boxClassName)}>
        <p className="text-base font-medium">{celebratingText}</p>
      </div>
    );
  }

  const units = [
    { value: String(time.days).padStart(2, "0"), label: "Days" },
    { value: String(time.hours).padStart(2, "0"), label: "Hours" },
    { value: String(time.minutes).padStart(2, "0"), label: "Minutes" },
    { value: String(time.seconds).padStart(2, "0"), label: "Seconds" },
  ];

  return (
    <div
      className="flex items-center justify-center gap-1.5 sm:gap-2.5 max-w-md mx-auto"
      role="timer"
      aria-live="off"
      aria-label={`${time.days} days, ${time.hours} hours, ${time.minutes} minutes, and ${time.seconds} seconds until the wedding`}
    >
      {units.map((u, idx) => (
        <div key={u.label} className="contents">
          <div className={cn("flex-1 min-w-0 text-center", boxClassName)}>
            <div className={numberClassName}>{u.value}</div>
            <div className={labelClassName}>{u.label}</div>
          </div>
          {idx < units.length - 1 && (
            <span aria-hidden="true" className={dividerClassName}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
