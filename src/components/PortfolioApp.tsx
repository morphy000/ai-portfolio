"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { PORTFOLIO_COPY, type Lang } from "@/data/portfolio";
import { GrainOverlay } from "./HudPrimitives";
import { TreeDisplacementCanvas } from "./TreeDisplacementCanvas";
import { DepthRail } from "./DepthRail";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProductShowcase } from "./ProductShowcase";
import { EngineeringBento } from "./EngineeringBento";
import { ExperienceAndStack } from "./ExperienceAndStack";
import { ContactSection } from "./ContactSection";

export function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("ru");
  const copy = PORTFOLIO_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "ru"
        ? "Дмитрий — AI-инженер & Python-разработчик"
        : "Dmitry — AI Systems Engineer & Python Developer";
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f6]">
        {/* Persistent full-viewport WebGL camera gliding Crown -> Trunk -> Roots */}
        <TreeDisplacementCanvas />
        <GrainOverlay />
        <DepthRail lang={lang} />
        <Navbar lang={lang} onToggleLang={setLang} copy={copy.nav} />
        <main className="relative z-10">
          <HeroSection copy={copy.hero} />
          <ProductShowcase lang={lang} copy={copy.systems} />
          <EngineeringBento copy={copy.scope} />
          <ExperienceAndStack copy={copy.experience} />
        </main>
        <div className="relative z-10">
          <ContactSection copy={copy.contact} />
        </div>
      </div>
    </MotionConfig>
  );
}
