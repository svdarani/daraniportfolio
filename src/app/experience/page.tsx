"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import { experiencesData } from "@/data/experience";
import { achievementsData } from "@/data/achievements";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const experienceWatermarkLogos: Record<string, { src: string; alt: string }> = {
  "aakam-shine": {
    src: "/images/experience/aakam-shine.png",
    alt: "Aakam Shine logo",
  },
  aakam360: {
    src: "/images/experience/aakam360.png",
    alt: "Aakam360 logo",
  },
  "startnet-ventures": {
    src: "/images/experience/startnet-ventures.png",
    alt: "StartNet Ventures logo",
  },
  "artza-designs": {
    src: "/images/experience/artza-designs.png",
    alt: "Artza Designs logo",
  },
  "education-btech": {
    src: "/images/experience/sri-shanmugha.png",
    alt: "Sri Shanmugha College of Engineering and Technology logo",
  },
  "education-hsc": {
    src: "/images/experience/spb-school.png",
    alt: "SPB Matriculation Higher Secondary School logo",
  },
  "education-sslc": {
    src: "/images/experience/spb-school.png",
    alt: "SPB Matriculation Higher Secondary School logo",
  },
};

const filterTabs = [
  "All",
  "Professional Roles",
  "Education",
  "Certifications",
];

export default function ExperiencePage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredExperiences = experiencesData.filter((item) => {
    if (activeTab === "All") return true;
    if (activeTab === "Professional Roles") return item.type !== "Education";
    if (activeTab === "Education") return item.type === "Education";
    return false;
  });

  return (
    <div className="min-h-screen bg-white text-[#141628] selection:bg-[#141628] selection:text-white transition-colors duration-300">
      {/* Global Navigation (Bottom Dock) */}
      <NovaNavbar />

      <main className="pt-20 sm:pt-28 pb-24 max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Page Header: Minimalist Display Title matching Reference Image */}
        <div className="mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E1E2E3] bg-[#F3F4F7] text-[11px] uppercase tracking-[0.14em] font-medium text-[#141628] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3CCD29] animate-pulse" />
            <span>JOURNEY &amp; CREDENTIALS</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-medium tracking-[-0.03em] text-[#141628] mb-6">
            Experience
          </h1>

          <p className="text-base sm:text-xl text-[#4C4D61] max-w-3xl font-normal leading-relaxed">
            Professional experience, education, and certifications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 pb-6 border-b border-[#E1E2E3]">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white font-semibold shadow-xs"
                    : "text-[#4C4D61] hover:text-[#141628] bg-[#F3F4F7] border border-[#E1E2E3] hover:border-[#C9CAD6]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="experience-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#141628] z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Experience List */}
        {(activeTab === "All" || activeTab === "Professional Roles" || activeTab === "Education") && (
          <div className="border-t border-[#E1E2E3] mb-20 sm:mb-28">
            <AnimatePresence mode="popLayout">
              {filteredExperiences.map((item, idx) => {
                const watermark = experienceWatermarkLogos[item.id];
                return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group relative overflow-hidden py-8 sm:py-12 border-b border-[#E1E2E3] flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-14 transition-colors hover:bg-[#F6F7FA] px-3 sm:px-5 rounded-2xl"
                >
                  {/* Hover Background Company Logo Watermark */}
                  {watermark && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-end pointer-events-none select-none absolute right-8 bottom-6 w-[280px] lg:w-[340px] h-[110px] lg:h-[130px] opacity-0 translate-x-5 scale-95 group-hover:opacity-[0.2] group-hover:translate-x-0 group-hover:scale-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"
                    >
                      <Image
                        src={watermark.src}
                        alt={watermark.alt}
                        fill
                        sizes="340px"
                        className="object-contain object-right"
                      />
                    </div>
                  )}

                  {/* Left Column */}
                  <div className="relative z-10 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#6B6967] uppercase tracking-wider mb-2">
                      <span>{item.type}</span>
                    </div>

                    <h2 className="text-xl sm:text-3xl font-medium text-[#141628] tracking-tight">
                      {item.organization}
                    </h2>

                    <div className="text-base sm:text-lg font-normal text-[#6B6967] mt-1 mb-3">
                      {item.role}
                    </div>

                    <p className="text-sm sm:text-base text-[#4C4D61] leading-relaxed font-normal mb-5">
                      {item.description}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-1.5 mb-5">
                      {item.responsibilities.map((resp, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#4C4D61]">
                          <FiCheckCircle className="w-3.5 h-3.5 text-[#141628] mt-1 flex-shrink-0" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-[#F3F4F7] border border-[#E1E2E3] text-[11px] text-[#141628]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Period */}
                  <div className="relative z-10 text-lg sm:text-2xl font-medium text-[#4C4D61] md:text-right whitespace-nowrap self-start md:pt-1">
                    {item.period}
                  </div>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Certifications Section */}
        {(activeTab === "All" || activeTab === "Certifications") && (
          <section className="mb-24 sm:mb-32">
            <div className="mb-10">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#141628] mb-3">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievementsData.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="p-7 rounded-[28px] bg-[#F6F7FA] text-[#141628] border border-[#E1E2E3] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E3E8F4]">
                      <span className="text-[11px] uppercase tracking-wider text-[#0F2BD8] font-medium">
                        {item.category}
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-[#EEF1F8] text-[#070B1E]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium text-[#070B1E] mb-1.5">
                      {item.title}
                    </h3>

                    <div className="text-xs text-[#5D6884] mb-3">
                      {item.issuer}
                    </div>

                    <p className="text-xs sm:text-sm text-[#45506C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Minimalist Bottom CTA Block */}
        <section className="p-8 sm:p-14 rounded-[30px] bg-[#F6F7FA] text-[#141628] border border-[#E1E2E3] flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium text-[#070B1E] mb-2 tracking-tight">
              Have an opportunity or project?
            </h2>
            <p className="text-sm sm:text-base text-[#5D6884]">
              Actively seeking opportunities to apply technical knowledge and contribute to innovative projects.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white font-medium text-sm transition-all duration-300 shadow-sm"
          >
            <span>Let&apos;s Connect</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </section>
      </main>

      <NovaFooter />
    </div>
  );
}
