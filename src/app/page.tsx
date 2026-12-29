"use client";

import React from "react";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaHero } from "@/components/sections/NovaHero";
import { HomeStatement } from "@/components/Home/HomeStatement";
import { ExperienceSection } from "@/components/Home/ExperienceSection";
import { HomeWorkSection } from "@/components/Home/HomeWorkSection";
import { ProcessSection } from "@/components/Home/ProcessSection";
import { CreativeDeveloperPillars } from "@/components/Home/CreativeDeveloperPillars";
import { TalkContactSection } from "@/components/Home/TalkContactSection";
import { OversizedFooter } from "@/components/Home/OversizedFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#141628] font-primary relative overflow-x-clip selection:bg-[#141628] selection:text-white transition-colors duration-200">
      {/* Accessible SEO Content */}
      <div className="sr-only">
        <h1>
          Darani Viswanathan — Graphic Designer | Front-end Developer | AI &amp; Data Science Graduate (2028)
        </h1>
        <p>
          Third-year B.Tech student in Artificial Intelligence &amp; Data Science with 20+ months of hands-on experience across graphic design, UI/UX design, web development, and branding.
        </p>
      </div>

      {/* Global Navigation (Bottom Dock) */}
      <NovaNavbar />

      {/* Hero Section */}
      <NovaHero />

      {/* 01. Statement / Intro Section */}
      <HomeStatement />

      {/* 02. Experience Section (matching reference model) */}
      <ExperienceSection />

      {/* 03. Work Section (matching reference model) */}
      <HomeWorkSection />

      {/* 04. 5 steps from the first call to launch */}
      <ProcessSection />

      {/* 05. Skills Section */}
      <CreativeDeveloperPillars />

      {/* 04. That's all for now. Got a project in mind? Let's Talk */}
      <TalkContactSection />

      {/* 05. Chaos Creator Oversized Typographic Footer */}
      <OversizedFooter />
    </main>
  );
}

