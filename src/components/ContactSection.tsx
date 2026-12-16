"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  GithubLogo,
  PaperPlaneTilt,
  FileText,
} from "@phosphor-icons/react";
import { CornerFrame } from "./HudPrimitives";
import { LINKS, type PortfolioCopy } from "@/data/portfolio";

interface ContactSectionProps {
  copy: PortfolioCopy["contact"];
}

export function ContactSection({ copy }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.telegramHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.open(LINKS.telegram, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <footer id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <CornerFrame
          border
          cornerSize={16}
          className="bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_62%),#0b0b0e] px-6 py-10 sm:px-12 sm:py-14"
        >
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              {/* Eyebrow #2 of 2 allowed on page */}
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                {copy.eyebrow}
              </div>
              <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                {copy.heading}
              </h2>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed font-light text-zinc-400">
                {copy.subtext}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <button
                type="button"
                onClick={handleCopy}
                className="hud-glass inline-flex items-center justify-center gap-2.5 whitespace-nowrap border border-white/30 bg-white/[0.1] px-5 py-3 text-sm text-white transition-all hover:border-white/60 hover:bg-white/[0.18] active:scale-[0.98]"
              >
                {copied ? (
                  <Check size={16} weight="regular" />
                ) : (
                  <Copy size={16} weight="light" />
                )}
                <span>{copied ? copy.copied : copy.copyTelegram}</span>
              </button>

              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/20 bg-white/[0.03] px-5 py-3 text-sm text-zinc-100 transition-all hover:border-white/45 hover:bg-white/[0.08] active:scale-[0.98]"
              >
                <PaperPlaneTilt size={16} weight="light" />
                <span>{copy.openTelegram}</span>
                <ArrowUpRight size={14} weight="light" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.085] pt-6 font-mono text-xs text-zinc-400">
            <span>{copy.footerNote}</span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
              >
                <GithubLogo size={15} weight="light" />
                <span>{copy.openGithub}</span>
              </a>
              <a
                href={LINKS.hhResume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
              >
                <FileText size={15} weight="light" />
                <span>{copy.openResume}</span>
              </a>
            </div>
          </div>
        </CornerFrame>
      </div>
    </footer>
  );
}
