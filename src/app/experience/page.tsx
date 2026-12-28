"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NovaNavbar } from "@/components/layout/NovaNavbar";
import { NovaFooter } from "@/components/layout/NovaFooter";
import { experiencesData } from "@/data/experience";
import { achievementsData } from "@/data/achievements";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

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
    <div className="min-h-screen cobalt-atmosphere text-white selection:bg-[#2845EC] selection:text-white transition-colors duration-300">
      {/* Global Navigation (Bottom Dock) */}
      <NovaNavbar />

      <main className="pt-20 sm:pt-28 pb-24 max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Page Header: Minimalist Display Title matching Reference Image */}
        <div className="mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-[11px] uppercase tracking-[0.14em] font-medium text-white mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8C8EB] animate-pulse" />
            <span>JOURNEY &amp; CREDENTIALS</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-medium tracking-[-0.03em] text-white mb-6">
            Experience.
          </h1>

          <p className="text-base sm:text-xl text-[#DCE4F5] max-w-3xl font-normal leading-relaxed">
            Professional experience, education, and certifications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 pb-6 border-b border-neutral-300/80 dark:border-white/10">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#070B1E] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white bg-white/10 border border-white/20 hover:border-white/40"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="experience-filter-pill"
                    className="absolute inset-0 rounded-full bg-white z-0"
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
          <div className="border-t border-neutral-300/80 dark:border-white/10 mb-20 sm:mb-28">
            <AnimatePresence mode="popLayout">
              {filteredExperiences.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group py-8 sm:py-12 border-b border-white/15 flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-14 transition-colors hover:bg-white/[0.04] px-3 sm:px-5 rounded-2xl"
                >
                  {/* Left Column */}
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#B8C4E4] uppercase tracking-wider mb-2">
                      <span>{item.type}</span>
                      <span>•</span>
                      <span>{item.location}</span>
                    </div>

                    <h2 className="text-xl sm:text-3xl font-medium text-white mb-3 group-hover:text-[#DCE4F5] transition-colors tracking-tight">
                      {item.role} at {item.organization}
                    </h2>

                    <p className="text-sm sm:text-base text-[#C8D5F7] leading-relaxed font-normal mb-5">
                      {item.description}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-1.5 mb-5">
                      {item.responsibilities.map((resp, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#DCE4F5]">
                          <FiCheckCircle className="w-3.5 h-3.5 text-[#7F9AD1] mt-1 flex-shrink-0" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Period */}
                  <div className="text-lg sm:text-2xl font-medium text-[#B8C8EB] md:text-right whitespace-nowrap self-start md:pt-1">
                    {item.period}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Certifications Section */}
        {(activeTab === "All" || activeTab === "Certifications") && (
          <section className="mb-24 sm:mb-32">
            <div className="mb-10">
              <h2 className="font-debata text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white mb-3">
                Certifications.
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
                  className="p-7 rounded-[28px] bg-white text-[#070B1E] border border-white shadow-[0_18px_44px_rgba(5,11,46,0.28)] flex flex-col justify-between"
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
        <section className="p-8 sm:p-14 rounded-[30px] bg-white text-[#070B1E] border border-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_24px_60px_rgba(5,11,46,0.22)]">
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
