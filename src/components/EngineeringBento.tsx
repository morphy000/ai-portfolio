"use client";

import { motion } from "motion/react";
import type { PortfolioCopy } from "@/data/portfolio";

interface EngineeringBentoProps {
  copy: PortfolioCopy["scope"];
}

export function EngineeringBento({ copy }: EngineeringBentoProps) {
  return (
    <section
      id="scope"
      className="relative border-b border-white/[0.085] py-20 sm:py-28"
    >
      {/* Subtle architectural hatch divider bar at top */}
      <div
        aria-hidden="true"
        className="hud-hatch absolute inset-x-0 top-0 h-3 border-b border-white/[0.06]"
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed font-light text-zinc-400">
            {copy.lead}
          </p>
        </div>

        {/* Exact 4-cell asymmetric bento (7+5 / 5+7) with surface diversity */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {copy.items.map((item, idx) => {
            const colClass =
              item.span === "wide" ? "md:col-span-7" : "md:col-span-5";
            const surfaceClass =
              item.surface === "dots"
                ? "hud-dot-grid bg-[#0d0d10]"
                : item.surface === "radial"
                  ? "bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.08),transparent_55%),#0b0b0e]"
                  : item.surface === "hatch"
                    ? "hud-hatch bg-[#0b0b0e]"
                    : "bg-[#0e0e12]";

            return (
              <motion.article
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${colClass} ${surfaceClass} relative flex flex-col justify-between border border-white/[0.09] p-6 sm:p-8`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>{item.code}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 border border-white/35"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-normal tracking-[-0.015em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[56ch] text-[14px] leading-relaxed font-light text-zinc-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/[0.12] bg-[#09090b]/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
