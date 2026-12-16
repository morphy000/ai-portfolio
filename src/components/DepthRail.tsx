"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/data/portfolio";

interface DepthRailProps {
  lang: Lang;
}

const ZONES = [
  { id: "top", ru: "ДЕРЕВО", en: "TREE", code: "00" },
  { id: "systems", ru: "КРОНА", en: "CROWN", code: "01" },
  { id: "scope", ru: "СТВОЛ", en: "TRUNK", code: "02" },
  { id: "experience", ru: "КОРНИ", en: "ROOTS", code: "03" },
] as const;

/**
 * Quiet vertical HUD depth telemetry rail on xl screens showing
 * which anatomical layer of the tree the visitor is inspecting.
 */
export function DepthRail({ lang }: DepthRailProps) {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    for (const z of ZONES) {
      const el = document.getElementById(z.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Tree depth navigation"
      className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
    >
      {ZONES.map((z) => {
        const isCurrent = active === z.id;
        return (
          <a
            key={z.id}
            href={`#${z.id}`}
            className="group flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] transition-colors"
          >
            <span
              className={`transition-opacity ${
                isCurrent
                  ? "text-white opacity-100"
                  : "text-zinc-500 opacity-50 group-hover:opacity-90"
              }`}
            >
              {lang === "ru" ? z.ru : z.en}
            </span>
            <span
              className={`block h-px transition-all ${
                isCurrent
                  ? "w-6 bg-white"
                  : "w-2.5 bg-white/30 group-hover:w-4 group-hover:bg-white/60"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
