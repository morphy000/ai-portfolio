"use client";

import { useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { LINKS, type Lang, type PortfolioCopy } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  copy: PortfolioCopy["nav"];
}

export function Navbar({ lang, onToggleLang, copy }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-white/[0.085] bg-[#09090b]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 sm:px-8">
        {/* Brand mark matching | SOLVANA | proportion */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.26em] text-white/95 transition-opacity hover:opacity-80"
        >
          <span aria-hidden="true" className="h-3.5 w-px bg-white/45" />
          <span>{copy.brand}</span>
          <span aria-hidden="true" className="h-3.5 w-px bg-white/45" />
        </a>

        {/* Single-line desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-2">
            {copy.links.map((item, idx) => (
              <div key={item.href} className="flex items-center gap-2">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-0.5 bg-white/35"
                  />
                )}
                <a
                  href={item.href}
                  className="px-1.5 py-1 text-[13px] font-light tracking-[0.02em] text-zinc-300 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </div>
            ))}
          </nav>

          {/* Language toggle */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center border border-white/[0.14] bg-white/[0.03] font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => onToggleLang("ru")}
              className={`px-2 py-1 transition-colors ${
                lang === "ru"
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              RU
            </button>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`px-2 py-1 transition-colors ${
                lang === "en"
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              EN
            </button>
          </div>

          {/* Sharp rectangular HUD CTA matching [ Sign Up ] */}
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-glass whitespace-nowrap border border-white/25 bg-white/[0.07] px-4 py-1.5 text-[13px] font-normal text-white transition-all hover:border-white/50 hover:bg-white/[0.14] active:scale-[0.98]"
          >
            {copy.cta}
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => onToggleLang(lang === "ru" ? "en" : "ru")}
            className="border border-white/20 px-2 py-1 font-mono text-[11px] text-zinc-200"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="border border-white/20 p-1.5 text-zinc-200"
          >
            {menuOpen ? <X size={18} weight="light" /> : <List size={18} weight="light" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-b border-white/[0.1] bg-[#09090b]/95 px-5 py-5 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm text-zinc-200"
              >
                {item.label}
              </a>
            ))}
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit border border-white/25 bg-white/[0.08] px-4 py-2 text-sm text-white"
            >
              {copy.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
