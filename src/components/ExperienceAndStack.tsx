"use client";

import { motion } from "motion/react";
import type { PortfolioCopy } from "@/data/portfolio";

interface ExperienceAndStackProps {
  copy: PortfolioCopy["experience"];
}

export function ExperienceAndStack({ copy }: ExperienceAndStackProps) {
  return (
    <section
      id="experience"
      className="relative border-b border-white/[0.085] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: verified timeline (synced 1:1 with hh.ru) */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
              {copy.heading}
            </h2>
            <p className="mt-3 font-mono text-xs text-zinc-400">
              {copy.totalLabel}
            </p>

            <div className="mt-10 space-y-8 border-l border-white/[0.12] pl-6">
              {copy.items.map((job, idx) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[29px] h-2 w-2 border border-white/60 bg-[#09090b]"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                    <span>{job.period}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-500">{job.duration}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-normal text-white">
                    {job.role}
                  </h3>
                  <div className="text-sm font-light text-zinc-400">
                    {job.company}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {job.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-[14px] leading-relaxed font-light text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-white/45"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column: 3 grouped stack clusters + availability */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
              {copy.stackHeading}
            </h2>

            <div className="mt-10 space-y-4">
              {copy.clusters.map((cluster) => (
                <div
                  key={cluster.title}
                  className="border border-white/[0.085] bg-[#0c0c0f] p-5"
                >
                  <div className="font-mono text-xs text-white/90">
                    {cluster.title}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {cluster.items.map((item) => (
                      <div
                        key={item}
                        className="border border-white/[0.07] bg-white/[0.02] px-3 py-2 font-mono text-[12px] text-zinc-300"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border border-white/[0.12] bg-white/[0.025] p-5">
              <div className="font-mono text-xs text-zinc-400">
                {copy.workFormatTitle}
              </div>
              <div className="mt-2 space-y-1 text-[14px] font-light text-zinc-200">
                {copy.workFormatLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
