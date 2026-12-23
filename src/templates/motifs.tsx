"use client";

import React from "react";

export function MandalaMotif({ className = "w-48 h-48", stroke = "#C9A24B" }: { className?: string; stroke?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="120" cy="120" r="110" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="3 4" />
      <circle cx="120" cy="120" r="92" stroke={stroke} strokeWidth="1" strokeOpacity="0.55" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 26 C132 48, 134 68, 120 84 C106 68, 108 48, 120 26Z"
            stroke={stroke}
            strokeWidth="1"
            strokeOpacity="0.65"
            fill={stroke}
            fillOpacity="0.06"
          />
          <circle cx="120" cy="19" r="2.2" fill={stroke} fillOpacity="0.6" />
          <path d="M120 40 L120 72" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.45" />
        </g>
      ))}
      <circle cx="120" cy="120" r="56" stroke={stroke} strokeWidth="1" strokeOpacity="0.5" />
      {innerPetals.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 68 C130 82, 128 96, 120 104 C112 96, 110 82, 120 68Z"
            stroke={stroke}
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        </g>
      ))}
      <circle cx="120" cy="120" r="18" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.8" />
      <circle cx="120" cy="120" r="6" fill={stroke} fillOpacity="0.65" />
    </svg>
  );
}

export function PaisleyCorner({ className = "w-16 h-16", color = "#C9A24B" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <path d="M4 4 L76 4 M4 4 L4 76" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      <path d="M12 12 L52 12 M12 12 L12 52" stroke={color} strokeWidth="0.7" strokeOpacity="0.5" />
      <path
        d="M14 14 C28 14, 34 26, 26 36 C21 42, 14 38, 16 30 C18 22, 26 24, 24 29"
        stroke={color}
        strokeWidth="1.1"
        strokeOpacity="0.85"
      />
      <path
        d="M14 14 C14 28, 26 34, 36 26 C42 21, 38 14, 30 16"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle cx="14" cy="14" r="3" fill={color} fillOpacity="0.8" />
    </svg>
  );
}

export function OrnateDivider({ color = "#C9A24B", className = "w-48 h-6" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 220 24" fill="none" aria-hidden="true" className={className}>
      <line x1="6" y1="12" x2="86" y2="12" stroke={color} strokeWidth="0.9" strokeOpacity="0.65" />
      <line x1="134" y1="12" x2="214" y2="12" stroke={color} strokeWidth="0.9" strokeOpacity="0.65" />
      <path d="M110 3 L122 12 L110 21 L98 12 Z" stroke={color} strokeWidth="1.1" fill={color} fillOpacity="0.18" />
      <circle cx="88" cy="12" r="2.2" fill={color} />
      <circle cx="132" cy="12" r="2.2" fill={color} />
      <circle cx="110" cy="12" r="2.5" fill={color} />
    </svg>
  );
}

export function BotanicalSprig({
  className = "w-40 h-20",
  petalColor = "#D4939B",
  leafColor = "#7E9480",
}: {
  className?: string;
  petalColor?: string;
  leafColor?: string;
}) {
  return (
    <svg viewBox="0 0 200 90" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 66 C56 42, 102 36, 184 48"
        stroke={leafColor}
        strokeWidth="1.2"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <path d="M44 52 C40 34, 54 28, 62 42 C54 50, 48 52, 44 52Z" fill={leafColor} fillOpacity="0.28" stroke={leafColor} strokeWidth="0.8" />
      <path d="M74 44 C76 26, 92 24, 94 40 C86 46, 80 46, 74 44Z" fill={leafColor} fillOpacity="0.24" stroke={leafColor} strokeWidth="0.8" />
      <path d="M126 42 C134 26, 148 28, 146 44 C138 48, 130 46, 126 42Z" fill={leafColor} fillOpacity="0.24" stroke={leafColor} strokeWidth="0.8" />
      <path d="M150 46 C158 58, 170 62, 174 48 C164 42, 156 42, 150 46Z" fill={leafColor} fillOpacity="0.28" stroke={leafColor} strokeWidth="0.8" />
      <path d="M62 50 C58 66, 72 72, 78 58 C72 52, 66 50, 62 50Z" fill={leafColor} fillOpacity="0.22" stroke={leafColor} strokeWidth="0.8" />
      {/* Center blossom */}
      <g transform="translate(106 38)">
        <circle cx="-8" cy="-4" r="9" fill={petalColor} fillOpacity="0.32" />
        <circle cx="8" cy="-5" r="8.5" fill={petalColor} fillOpacity="0.28" />
        <circle cx="6" cy="7" r="8.5" fill={petalColor} fillOpacity="0.26" />
        <circle cx="-6" cy="7" r="8" fill={petalColor} fillOpacity="0.3" />
        <circle cx="0" cy="0" r="5" fill={petalColor} fillOpacity="0.65" />
        <circle cx="0" cy="0" r="2" fill="#FFF8F4" />
      </g>
      <circle cx="158" cy="34" r="5" fill={petalColor} fillOpacity="0.38" />
      <circle cx="48" cy="36" r="4" fill={petalColor} fillOpacity="0.35" />
    </svg>
  );
}

export function JharokhaArchSvg({
  className = "w-full h-16",
  stroke = "#B84A32",
  fill = "#F6EBDC",
}: {
  className?: string;
  stroke?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="0 0 360 72" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path
        d="M0 72 V54 C24 54, 34 38, 56 38 C76 38, 86 24, 112 24 C132 24, 148 12, 180 4 C212 12, 228 24, 248 24 C274 24, 284 38, 304 38 C326 38, 336 54, 360 54 V72"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
        strokeOpacity="0.7"
      />
      <path
        d="M16 72 V59 C36 59, 44 46, 62 46 C80 46, 90 33, 114 33 C132 33, 150 22, 180 14 C210 22, 228 33, 246 33 C270 33, 280 46, 298 46 C316 46, 324 59, 344 59 V72"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeDasharray="4 3"
      />
      <circle cx="180" cy="4" r="3.5" fill={stroke} />
    </svg>
  );
}

export function OceanWaveDivider({
  fillTop = "#F8FCFD",
  fillBottom = "#E6F3F8",
  className = "w-full h-14",
}: {
  fillTop?: string;
  fillBottom?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 393 64"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <rect width="393" height="64" fill={fillTop} />
      <path
        d="M0 30 C70 10, 140 48, 210 28 C275 10, 335 44, 393 24 V64 H0 Z"
        fill={fillBottom}
        fillOpacity="0.55"
      />
      <path
        d="M0 40 C80 56, 155 18, 240 38 C310 54, 355 26, 393 38 V64 H0 Z"
        fill={fillBottom}
      />
    </svg>
  );
}

export function ArtDecoBurst({ className = "w-56 h-56", color = "#F2C96B" }: { className?: string; color?: string }) {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      {rays.map((deg) => {
        const len = deg % 30 === 0 ? 110 : 72;
        return (
          <line
            key={deg}
            x1="120"
            y1="120"
            x2="120"
            y2={120 - len}
            stroke={color}
            strokeWidth={deg % 30 === 0 ? "0.9" : "0.5"}
            strokeOpacity={deg % 30 === 0 ? "0.55" : "0.28"}
            transform={`rotate(${deg} 120 120)`}
          />
        );
      })}
      <circle cx="120" cy="120" r="34" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
      <rect x="96" y="96" width="48" height="48" stroke={color} strokeWidth="0.7" strokeOpacity="0.45" transform="rotate(45 120 120)" />
    </svg>
  );
}
