"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CornerFrame } from "./HudPrimitives";
import { SystemDemo } from "./SystemDemos";
import type { Lang, PortfolioCopy, ProjectId } from "@/data/portfolio";

interface ProductShowcaseProps {
  lang: Lang;
  copy: PortfolioCopy["systems"];
}

export function ProductShowcase({ lang, copy }: ProductShowcaseProps) {
  const [activeId, setActiveId] = useState<ProjectId>("onomasticon");
  const active =
    copy.cases.find((c) => c.id === activeId) ?? copy.cases[0];

  return (
    <section
      id="systems"
      className="relative border-b border-white/[0.085] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Eyebrow #1 of 2 allowed on page */}
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            {copy.eyebrow}
          </div>
          <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed font-light text-zinc-400">
            {copy.lead}
          </p>
        </div>

        {/* Master-detail engineering inspector */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left selector index */}
          <div
            role="tablist"
            aria-label={copy.heading}
            className="flex flex-col border border-white/[0.085] bg-[#0c0c0f] lg:col-span-4"
          >
            {copy.cases.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group relative flex flex-col items-start px-5 py-5 text-left transition-colors ${
                    idx > 0 ? "border-t border-white/[0.085]" : ""
                  } ${
                    isSelected
                      ? "bg-white/[0.06] text-white"
                      : "text-zinc-400 hover:bg-white/[0.025] hover:text-zinc-200"
                  }`}
                >
                  {/* Active left bar */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[2px] bg-white"
                    />
                  )}
                  <div className="flex w-full items-center justify-between font-mono text-[11px]">
                    <span
                      className={
                        isSelected ? "text-white" : "text-zinc-500"
                      }
                    >
                      {item.index}
                    </span>
                    <span className="text-[10px] tracking-[0.06em] text-zinc-500">
                      {item.domain}
                    </span>
                  </div>
                  <div className="mt-2 text-lg font-normal tracking-[-0.01em] text-inherit">
                    {item.name}
                  </div>
                  <div className="mt-1 text-[13px] leading-snug font-light text-zinc-400">
                    {item.tagline}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right active product dossier + live interactive inspector */}
          <div className="lg:col-span-8">
            <CornerFrame
              border
              cornerSize={14}
              className="h-full bg-[#0b0b0e] p-5 sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id + lang}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-6"
                >
                  {/* Top header inside case frame */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.085] pb-5">
                    <div>
                      <div className="font-mono text-[11px] text-zinc-500">
                        {active.index} · {active.role}
                      </div>
                      <h3 className="mt-1.5 text-2xl font-light tracking-[-0.015em] text-white sm:text-[28px]">
                        {active.name}
                      </h3>
                      <p className="mt-1 text-sm font-light text-zinc-400">
                        {active.tagline}
                      </p>
                    </div>

                    {active.link && (
                      <a
                        href={active.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 whitespace-nowrap border border-white/25 bg-white/[0.06] px-3.5 py-2 font-mono text-xs text-white transition-all hover:border-white/55 hover:bg-white/[0.14] active:scale-[0.98]"
                      >
                        <span>{active.link.label}</span>
                        <ArrowUpRight size={14} weight="regular" />
                      </a>
                    )}
                  </div>

                  {/* Interactive runtime preview */}
                  <SystemDemo projectId={active.id} lang={lang} />

                  {/* Grounded technical breakdown */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <div className="font-mono text-[11px] text-zinc-500">
                        {copy.problemLabel}
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed font-light text-zinc-300">
                        {active.problem}
                      </p>

                      <div className="mt-5 font-mono text-[11px] text-zinc-500">
                        {copy.proofLabel}
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed font-light text-zinc-200">
                        {active.proof}
                      </p>
                    </div>

                    <div className="md:col-span-7">
                      <div className="font-mono text-[11px] text-zinc-500">
                        {copy.archLabel}
                      </div>
                      <ul className="mt-2 space-y-2.5">
                        {active.architecture.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[14px] leading-relaxed font-light text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-white/60"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Stack strip */}
                  <div className="flex flex-wrap gap-2 border-t border-white/[0.085] pt-4">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/[0.11] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </CornerFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
