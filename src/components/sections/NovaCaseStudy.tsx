"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NovaSectionHeader } from "../ui/NovaSectionHeader";
import { NovaButton } from "../ui/NovaButton";
import { FiAlertCircle, FiActivity, FiCheckCircle, FiAward } from "react-icons/fi";

const caseStudies = [
  {
    id: "artza-designs",
    slug: "artza-designs",
    badge: "BRANDING & WEB",
    title: "Artza Designs — Design Strategist & Founder",
    summary:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
    image: "/images/project/artza-designs.jpg",
    problem:
      "Developing cohesive brand identities, digital experiences, and campaign creatives for client projects.",
    process:
      "Led creative strategy, UI/UX design, website development, social media strategies, and creative team coordination.",
    solution:
      "Managed end-to-end branding, design, and web execution across multiple client projects.",
    result:
      "Delivered 100+ promotional designs for client projects and digital campaigns.",
  },
  {
    id: "saas-connect-2025",
    slug: "saas-connect-2025",
    badge: "EVENT BRANDING",
    title: "SaaS.Connect 2025 — Event Branding & Graphic Design",
    summary:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
    image: "/images/project/saas-connect-2025.jpg",
    problem:
      "Supporting event promotions and audience engagement with consistent event branding.",
    process:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets.",
    solution:
      "Maintained consistent branding across event-related visual communication and creative design activities.",
    result:
      "Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
  },
  {
    id: "the-next-startup-summit-2026",
    slug: "the-next-startup-summit-2026",
    badge: "EVENT BRANDING",
    title: "The NEXT Startup Summit 2026 — Event Branding & Creative Design",
    summary:
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
    image: "/images/project/the-next-startup-summit-2026.jpg",
    problem:
      "Creating an engaging and user-friendly digital experience and consistent identity for the startup summit.",
    process:
      "Worked on website design, content presentation, sponsorship-related creative materials, and event promotions.",
    solution:
      "Aligned digital presentation and visual content to support the startup summit.",
    result:
      "Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
  },
  {
    id: "tamirabot",
    slug: "tamirabot",
    badge: "WEB DESIGN & B2B",
    title: "Tamirabot — EV Charging Products Website",
    summary:
      "Responsive B2B website showcasing EV charging connectors, portable chargers, cables, adapters, and custom precision machining capabilities across desktop, tablet, and mobile.",
    image: "/images/project/tamirabot.jpg",
    problem:
      "OEMs and charging infrastructure buyers needed a clear, scannable site to browse EV charging hardware, production capabilities, and submit quote requests.",
    process:
      "Structured Products, Production Capability, search, language switcher, and direct Request a Quote flows with responsive layouts.",
    solution:
      "Delivered a clean, high-contrast B2B web interface presenting hardware specs, standards, and quote CTAs clearly on every screen size.",
    result:
      "Live website at tamirabot.com serving global B2B EV charging and precision machining customers.",
  },
];

export const NovaCaseStudy: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = caseStudies[selectedIndex];

  return (
    <section className="section-contain py-24 sm:py-32 bg-white dark:bg-black relative transition-colors">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <NovaSectionHeader
          eyebrow="04 / CASE STUDIES"
          titleStart="In-Depth"
          titleHighlight="Case Studies"
          description="In-depth breakdowns showing the Problem, Process, Solution, and Deliverable for selected projects."
        />

        {/* Case Study Switcher Pills with sliding indicator */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-neutral-200 dark:border-white/10">
          {caseStudies.map((cs, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                data-cursor="LINK"
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-modernist transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? "text-white dark:text-black font-semibold"
                    : "text-neutral-600 dark:text-[#A3A3A3] hover:text-black dark:hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="casestudy-active-pill"
                    className="absolute inset-0 rounded-xl bg-black dark:bg-white shadow-sm z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 w-1.5 h-1.5 rounded-full ${
                    isSelected ? "bg-white dark:bg-black" : "bg-neutral-400 dark:bg-neutral-600"
                  }`}
                />
                <span className="relative z-10">{cs.badge}</span>
              </button>
            );
          })}
        </div>

        {/* Main Case Study Card with AnimatePresence */}
        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 pb-10 border-b border-neutral-200 dark:border-white/10">
                <div className="lg:col-span-7">
                  <span className="text-[11px] font-modernist font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-neutral-300 mb-2 inline-block">
                    {current.badge}
                  </span>
                  <h3 className="font-debata text-2xl sm:text-3xl lg:text-4xl font-semibold text-neutral-950 dark:text-white mb-4 leading-tight tracking-[-0.02em]">
                    {current.title}
                  </h3>
                  <p className="font-modernist text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    data-cursor="PROJECT"
                    data-cursor-text="View"
                    className="relative aspect-[16/9] w-full max-w-[420px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-sm mb-4 group cursor-pointer"
                  >
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      loading="lazy"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105 transform-gpu"
                      sizes="420px"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </motion.div>

                  <NovaButton
                    href={`/projects/${current.slug}`}
                    variant="primary"
                    size="sm"
                  >
                    View Full Case Study
                  </NovaButton>
                </div>
              </div>

              {/* 4-Stage Grid: Problem, Process, Solution, Result */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* 01. Problem */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-white/10 hover:border-black/40 dark:hover:border-white/40 transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-2 mb-3 text-black dark:text-white">
                    <FiAlertCircle className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    <h4 className="font-modernist text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                      01. Problem
                    </h4>
                  </div>
                  <p className="font-modernist text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {current.problem}
                  </p>
                </motion.div>

                {/* 02. Process */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-white/10 hover:border-black/40 dark:hover:border-white/40 transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-2 mb-3 text-black dark:text-white">
                    <FiActivity className="w-4 h-4 transition-transform group-hover:scale-110" />
                    <h4 className="font-modernist text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                      02. Process
                    </h4>
                  </div>
                  <p className="font-modernist text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {current.process}
                  </p>
                </motion.div>

                {/* 03. Solution */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-white/10 hover:border-black/40 dark:hover:border-white/40 transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-2 mb-3 text-black dark:text-white">
                    <FiCheckCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
                    <h4 className="font-modernist text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                      03. Solution
                    </h4>
                  </div>
                  <p className="font-modernist text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {current.solution}
                  </p>
                </motion.div>

                {/* 04. Result */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-white/10 hover:border-black/40 dark:hover:border-white/40 transition-colors shadow-sm group"
                >
                  <div className="flex items-center gap-2 mb-3 text-black dark:text-white">
                    <FiAward className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    <h4 className="font-modernist text-xs uppercase tracking-wider font-semibold text-neutral-900 dark:text-white">
                      04. Result / Output
                    </h4>
                  </div>
                  <p className="font-modernist text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {current.result}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

