"use client";

import React from "react";

interface CornerFrameProps {
  children: React.ReactNode;
  className?: string;
  cornerSize?: number;
  border?: boolean;
}

/**
 * Architectural viewfinder frame with subtle 1px corner brackets (⌜ ⌝ ⌞ ⌟)
 * inspired by technical HUD reticles and monochrome editorial layouts.
 */
export function CornerFrame({
  children,
  className = "",
  cornerSize = 14,
  border = false,
}: CornerFrameProps) {
  const s = `${cornerSize}px`;
  return (
    <div
      className={`relative ${
        border ? "border border-white/[0.08]" : ""
      } ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ width: s, height: s }}
        className="pointer-events-none absolute top-0 left-0 border-t border-l border-white/35"
      />
      <span
        aria-hidden="true"
        style={{ width: s, height: s }}
        className="pointer-events-none absolute top-0 right-0 border-t border-r border-white/35"
      />
      <span
        aria-hidden="true"
        style={{ width: s, height: s }}
        className="pointer-events-none absolute bottom-0 left-0 border-b border-l border-white/35"
      />
      <span
        aria-hidden="true"
        style={{ width: s, height: s }}
        className="pointer-events-none absolute bottom-0 right-0 border-b border-r border-white/35"
      />
      {children}
    </div>
  );
}

/**
 * Full-viewport monochrome film grain overlay giving obsidian surfaces
 * tactile depth instead of flat digital black.
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.045] mix-blend-screen"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
      }}
    />
  );
}
