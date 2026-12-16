"use client";

import { motion } from "motion/react";
import { DotsNine } from "@phosphor-icons/react";
import { CornerFrame } from "./HudPrimitives";
import { TreeDisplacementCanvas } from "./TreeDisplacementCanvas";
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
      {/* Real-time WebGL Grid Displacement Tree + Solvana HUD orbital rings */}
      <TreeDisplacementCanvas />

      {/* Full-viewport Solvana precision crosshair axes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/[0.075]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[60%] h-px bg-white/[0.075]"
      />

      {/* Quiet corner HUD telemetry coordinates at upper margin */}
      <div className="pointer-events-none absolute inset-x-0 top-20 z-10 mx-auto hidden max-w-[1360px] justify-between px-8 font-mono text-[10px] tracking-[0.18em] text-zinc-500 sm:flex">
        <span>{copy.metaLeft}</span>
        <span>{copy.metaRight}</span>
      </div>

      {/* Bottom viewfinder frame matching Solvana hero architecture */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <CornerFrame
            cornerSize={16}
            className="flex flex-col justify-between gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:flex-row lg:items-end"
          >
            <div className="max-w-[600px]">
              <h1 className="text-[32px] leading-[1.12] font-light tracking-[-0.025em] text-white sm:text-[46px] lg:text-[52px]">
                <span className="block">{copy.headlineLine1}</span>
                <span className="block text-white/90">{copy.headlineLine2}</span>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed font-light text-zinc-400 sm:text-[16px]">
                {copy.subtext}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#systems"
                className="hud-glass group inline-flex items-center gap-3 whitespace-nowrap border border-white/25 bg-white/[0.09] px-6 py-3 text-[14px] font-normal tracking-[0.01em] text-white transition-all hover:border-white/55 hover:bg-white/[0.16] active:scale-[0.98]"
              >
                <span>{copy.cta}</span>
                <DotsNine
                  size={16}
                  weight="regular"
                  className="text-white/80 transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </div>
          </CornerFrame>
        </motion.div>
      </div>
    </section>
  );
}
