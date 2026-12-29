"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { experiencesData } from "@/data/experience";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

const orgBadges: Record<string, { initials: string; style: string }> = {
  "aakam-shine": {
    initials: "AS",
    style:
      "bg-gradient-to-br from-[#0F2BD8] via-[#4167D8] to-[#071042] text-white",
  },
  aakam360: {
    initials: "A3",
    style: "bg-[#141628] text-white",
  },
  "startnet-ventures": {
    initials: "SN",
    style: "bg-[#F3F4F7] text-[#141628] border border-[#DFE2EA]",
  },
  "artza-designs": {
    initials: "AD",
    style:
      "bg-gradient-to-br from-[#0D1117] via-[#1F2937] to-[#3B82F6] text-white",
  },
};

export const ExperienceSection: React.FC = () => {
  const displayExperiences = experiencesData.filter(
    (e) => e.type !== "Education"
  );

  // First entry expanded by default, matching the reference design
  const [openId, setOpenId] = useState<string | null>(
    displayExperiences[0]?.id ?? null
  );

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-28 bg-white text-[#141628] border-t border-[#E1E2E3]"
    >
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        {/* Two-Tone Heading matching reference screenshot */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.16] tracking-[-0.02em] text-[#141628] mb-12 sm:mb-16"
        >
          Experience, in practice.{" "}
          <span className="text-[#7D8193]">
            Where every step of my process was proven
          </span>
        </motion.h2>

        {/* Interactive Accordion Experience List */}
        <div className="border-t border-[#E1E2E3]">
          {displayExperiences.map((item) => {
            const isOpen = openId === item.id;
            const badge = orgBadges[item.id] ?? {
              initials: item.organization.slice(0, 2).toUpperCase(),
              style: "bg-[#141628] text-white",
            };

            return (
              <div
                key={item.id}
                className="border-b border-[#E1E2E3] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-panel-${item.id}`}
                  className="group w-full py-6 sm:py-7 px-2 -mx-2 rounded-2xl flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[#F6F7FA]/80 transition-colors cursor-pointer"
                >
                  {/* Left: Organization Emblem + Name / Role / Location */}
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xs font-semibold tracking-wider flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105 ${badge.style}`}
                    >
                      {badge.initials}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-[17px] sm:text-[18px] font-medium text-[#141628] leading-snug tracking-[-0.01em]">
                          {item.organization}
                        </span>
                        <span className="text-[15px] sm:text-[16px] font-normal text-[#4C4D61] leading-snug">
                          {item.role}
                        </span>
                      </div>
                      <div className="text-[13px] sm:text-[14px] text-[#6B6967] mt-0.5">
                        {item.location}
                      </div>
                    </div>
                  </div>

                  {/* Right: Period + Rotating + / × icon */}
                  <div className="flex items-center gap-4 sm:gap-5 flex-shrink-0 pt-1 sm:pt-0">
                    <span className="text-[12px] sm:text-[13px] text-[#4C4D61] tabular-nums whitespace-nowrap hidden sm:inline">
                      {item.period}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className="w-7 h-7 flex items-center justify-center text-[#6B6967] group-hover:text-[#141628] transition-colors"
                    >
                      <FiPlus className="w-5 h-5 stroke-[1.5]" />
                    </motion.span>
                  </div>
                </button>

                {/* Animated Expandable Details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`exp-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 sm:pb-8 pl-0 sm:pl-[64px] pr-2 sm:pr-8">
                        {/* Mobile period label */}
                        <div className="sm:hidden text-[12px] text-[#6B6967] mb-3 tabular-nums">
                          {item.period}
                        </div>

                        {/* Responsibility Bullets from Google Doc */}
                        <ul className="space-y-2.5 text-[14px] sm:text-[15px] text-[#4C4D61] leading-[1.6] mb-5 list-disc pl-4 marker:text-[#9CA3B5]">
                          {item.responsibilities.map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>

                        {/* Soft Skill Pills */}
                        <div className="flex flex-wrap gap-2">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1 rounded-full bg-[#F3F4F7] border border-[#E1E2E3] text-[12px] text-[#4C4D61] font-normal leading-none"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Subtle Footer Link */}
        <div className="mt-10 flex justify-start sm:justify-end">
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#141628] hover:text-[#4C4D61] transition-colors"
          >
            <span>View Full Journey &amp; Credentials</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
