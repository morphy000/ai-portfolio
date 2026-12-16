"use client";

import { motion } from "motion/react";
import type { PortfolioCopy } from "@/data/portfolio";

interface EngineeringBentoProps {
  copy: PortfolioCopy["scope"];
}

export function EngineeringBento({ copy }: EngineeringBentoProps) {
  const leftItems = [copy.items[0], copy.items[2]].filter(Boolean);
  const rightItems = [copy.items[1], copy.items[3]].filter(Boolean);

  return (
    <section
      id="scope"
      className="relative min-h-[100dvh] border-b border-white/[0.085] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="hud-hatch absolute inset-x-0 top-0 h-3 border-b border-white/[0.06]"
      />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="inline-block border border-white/[0.08] bg-[#09090b]/78 px-5 py-3.5 backdrop-blur-md">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
            {copy.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-0">
          {/* Left flanking cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {leftItems.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative border border-white/[0.11] bg-[#09090b]/84 p-6 backdrop-blur-md sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 left-full hidden h-px w-[20%] bg-white/25 lg:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[36px] left-[calc(120%-4px)] hidden h-2 w-2 border border-white/65 bg-[#09090b] lg:block"
                />

                <h3 className="text-xl font-normal tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed font-light text-zinc-300">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/[0.12] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Open central trunk spine */}
          <div
            aria-hidden="true"
            className="relative hidden lg:col-span-2 lg:flex lg:justify-center"
          >
            <div className="h-full w-px bg-white/[0.12]" />
          </div>

          {/* Right flanking cards */}
          <div className="flex flex-col gap-6 lg:col-span-5 lg:mt-20">
            {rightItems.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative border border-white/[0.11] bg-[#09090b]/84 p-6 backdrop-blur-md sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 right-full hidden h-px w-[20%] bg-white/25 lg:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[36px] right-[calc(120%-4px)] hidden h-2 w-2 border border-white/65 bg-[#09090b] lg:block"
                />

                <h3 className="text-xl font-normal tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed font-light text-zinc-300">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/[0.12] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
