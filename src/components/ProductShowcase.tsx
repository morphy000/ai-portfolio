"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, CornersOut, X } from "@phosphor-icons/react";
import { CornerFrame } from "./HudPrimitives";
import type { Lang, PortfolioCopy, ProjectId } from "@/data/portfolio";

interface ProductShowcaseProps {
  lang: Lang;
  copy: PortfolioCopy["systems"];
}

const CANOPY_NODE_POS: Record<ProjectId, { top: string; left: string }> = {
  onomasticon: { top: "13%", left: "38%" },
  wbleakguard: { top: "31%", left: "8%" },
  argus: { top: "49%", left: "36%" },
  hemoday: { top: "67%", left: "10%" },
  nearu: { top: "85%", left: "34%" },
};

export function ProductShowcase({ lang, copy }: ProductShowcaseProps) {
  const [activeId, setActiveId] = useState<ProjectId>("onomasticon");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active =
    copy.cases.find((c) => c.id === activeId) ?? copy.cases[0];
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const previewSrc = `${basePath}${active.preview.src}`;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  const handleSelect = (
    id: ProjectId,
    e?: MouseEvent<HTMLButtonElement>
  ) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      const x = e ? e.clientX / window.innerWidth : 0.27;
      const y = e ? e.clientY / window.innerHeight : 0.48;
      window.dispatchEvent(
        new CustomEvent("tree:burst", { detail: { x, y } })
      );
    }
  };

  return (
    <section
      id="systems"
      className="relative min-h-[100dvh] border-b border-white/[0.085] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="inline-block border border-white/[0.08] bg-[#09090b]/75 px-5 py-3.5 backdrop-blur-md">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
            {copy.heading}
          </h2>
        </div>

        {/* Clean Canopy Node Map (left) + Concise Product Visual & Facts (right) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Desktop spatial canopy markers over live WebGL crown (fixed height prevents layout shift) */}
          <div
            role="tablist"
            aria-label={copy.heading}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative h-[700px] border border-white/[0.085] bg-[#09090b]/16">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/[0.06]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.06]"
              />

              {copy.cases.map((item) => {
                const pos = CANOPY_NODE_POS[item.id];
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={(e) => handleSelect(item.id, e)}
                    style={{ top: pos.top, left: pos.left }}
                    className="group absolute -translate-y-1/2 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`relative flex h-5 w-5 shrink-0 items-center justify-center border transition-all ${
                          isSelected
                            ? "border-white bg-white/20 shadow-[0_0_16px_rgba(255,255,255,0.45)]"
                            : "border-white/40 bg-[#09090b]/70 group-hover:border-white/80"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 transition-colors ${
                            isSelected
                              ? "bg-white"
                              : "bg-white/60 group-hover:bg-white"
                          }`}
                        />
                      </span>

                      <span
                        aria-hidden="true"
                        className={`h-px transition-all ${
                          isSelected
                            ? "w-7 bg-white/75"
                            : "w-4 bg-white/30 group-hover:w-6 group-hover:bg-white/60"
                        }`}
                      />

                      <div
                        className={`hud-glass border px-4 py-2.5 backdrop-blur-md transition-all ${
                          isSelected
                            ? "border-white/55 bg-[#09090b]/88 text-white"
                            : "border-white/[0.14] bg-[#09090b]/72 text-zinc-300 group-hover:border-white/35 group-hover:text-white"
                        }`}
                      >
                        <div className="whitespace-nowrap text-[15px] font-normal tracking-[-0.01em]">
                          {item.name}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet compact 2x2 selector */}
          <div
            role="tablist"
            aria-label={copy.heading}
            className="grid grid-cols-2 gap-2.5 lg:hidden"
          >
            {copy.cases.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={(e) => handleSelect(item.id, e)}
                  className={`border px-4 py-3 text-left text-sm backdrop-blur-md transition-colors ${
                    isSelected
                      ? "border-white/50 bg-[#09090b]/90 text-white"
                      : "border-white/[0.12] bg-[#09090b]/75 text-zinc-400"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right active product card: locked desktop height so switching projects never shifts scroll */}
          <div className="lg:col-span-7">
            <CornerFrame
              border
              cornerSize={14}
              className="flex flex-col bg-[#09090b]/88 p-5 backdrop-blur-md sm:p-7 lg:h-[700px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id + lang}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  {/* Fixed-height single-row header so presence/absence of link never changes card height */}
                  <div className="flex min-h-[68px] flex-col justify-between gap-3 border-b border-white/[0.085] pb-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-light tracking-[-0.015em] text-white sm:text-[26px]">
                        {active.name}
                      </h3>
                      <p className="mt-1 truncate text-sm font-light text-zinc-400">
                        {active.tagline}
                      </p>
                    </div>

                    {active.link && (
                      <a
                        href={active.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-white/25 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] text-white transition-all hover:border-white/55 hover:bg-white/[0.14] active:scale-[0.98]"
                      >
                        <span>{active.link.label}</span>
                        <ArrowUpRight size={13} weight="regular" />
                      </a>
                    )}
                  </div>

                  {/* Clean 16:9 studio preview with click-to-expand */}
                  <div
                    onClick={() => setLightboxOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxOpen(true);
                      }
                    }}
                    className="group relative cursor-pointer overflow-hidden border border-white/[0.11] bg-[#0a0a0d]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={previewSrc}
                        alt={active.preview.alt}
                        className="h-full w-full object-cover brightness-[0.98] transition-all duration-500 group-hover:scale-[1.015] group-hover:brightness-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(9,9,11,0.45)_100%)]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-white/25 bg-[#09090b]/85 px-2.5 py-1 text-[11px] text-zinc-200 backdrop-blur-sm transition-colors group-hover:border-white/55 group-hover:text-white">
                        <CornersOut size={13} weight="light" />
                        <span>{copy.expandLabel}</span>
                      </span>
                    </div>
                  </div>

                  {/* Concise 3-bullet summary */}
                  <ul className="space-y-2.5">
                    {active.facts.map((fact) => (
                      <li
                        key={fact}
                        className="flex items-start gap-2.5 text-[14px] leading-relaxed font-light text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-white/60"
                        />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>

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

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090b]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl border border-white/20 bg-[#0b0b0e]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.1] px-4 py-3 text-sm text-zinc-200">
                <span>{active.name}</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="border border-white/20 p-1 text-zinc-200 transition-colors hover:border-white/50 hover:text-white"
                >
                  <X size={16} weight="light" />
                </button>
              </div>
              <img
                src={previewSrc}
                alt={active.preview.alt}
                className="max-h-[80vh] w-full bg-[#09090b] object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
