"use client";

import { motion } from "motion/react";
import { DotsNine } from "@phosphor-icons/react";
import { CornerFrame } from "./HudPrimitives";
import type { PortfolioCopy } from "@/data/portfolio";

interface HeroSectionProps {
  copy: PortfolioCopy["hero"];
}

export function HeroSection({ copy }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden border-b border-white/[0.085] pt-20 pb-10 sm:pb-14"
    >
      {/* Solvana precision crosshair axes over the fixed WebGL tree */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/[0.075]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[62%] h-px bg-white/[0.075]"
      />

      {/* Clean bottom viewfinder frame without top telemetry clutter */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <CornerFrame
            cornerSize={16}
            className="flex flex-col justify-between gap-8 bg-[#09090b]/55 px-6 py-7 backdrop-blur-[3px] sm:px-10 sm:py-9 lg:flex-row lg:items-end"
          >
            <div className="max-w-[680px]">
              <h1 className="text-[32px] leading-[1.12] font-light tracking-[-0.025em] text-white sm:text-[44px] lg:text-[48px]">
                <span className="block">{copy.headlineLine1}</span>
                <span className="block text-white/90">{copy.headlineLine2}</span>
              </h1>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed font-light text-zinc-300 sm:text-[16px]">
                {copy.subtext}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#systems"
                className="hud-glass group inline-flex items-center gap-3 whitespace-nowrap border border-white/30 bg-white/[0.1] px-6 py-3 text-[14px] font-normal tracking-[0.01em] text-white transition-all hover:border-white/60 hover:bg-white/[0.18] active:scale-[0.98]"
              >
                <span>{copy.cta}</span>
                <DotsNine
                  size={16}
                  weight="regular"
                  className="text-white/85 transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </div>
          </CornerFrame>
        </motion.div>
      </div>
    </section>
  );
}
