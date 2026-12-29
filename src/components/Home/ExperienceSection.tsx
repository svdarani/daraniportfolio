"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { experiencesData } from "@/data/experience";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

const orgLogos: Record<string, { src: string; alt: string; padding?: string }> = {
  "aakam-shine": {
    src: "/images/experience/aakam-shine-icon.png",
    alt: "Aakam Shine logo",
    padding: "p-1.5",
  },
  aakam360: {
    src: "/images/experience/aakam360-icon.png",
    alt: "Aakam360 logo",
    padding: "p-1.5",
  },
  "startnet-ventures": {
    src: "/images/experience/startnet-ventures-icon.png",
    alt: "StartNet Ventures logo",
    padding: "p-1.5",
  },
  "artza-designs": {
    src: "/images/experience/artza-designs-icon.png",
    alt: "Artza Designs logo",
    padding: "p-2",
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
            const logo = orgLogos[item.id];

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
                  className="group w-full py-6 sm:py-7 px-2 -mx-2 rounded-2xl flex items-center justify-between gap-4 text-left hover:bg-[#F6F7FA]/80 transition-colors cursor-pointer"
                >
                  {/* Left: Company Logo + Company Name / Role */}
                  <div className="flex items-center gap-4 min-w-0">
                    {logo ? (
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F8F9FB] border border-[#E6E8EE] flex items-center justify-center flex-shrink-0 overflow-hidden shadow-[0_1px_4px_rgba(20,22,40,0.05)] transition-transform duration-300 group-hover:scale-105 ${logo.padding ?? "p-1.5"}`}
                      >
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#141628] text-white flex items-center justify-center text-xs font-semibold tracking-wider flex-shrink-0">
                        {item.organization.slice(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex flex-col">
                      <span className="text-[16px] sm:text-[18px] font-medium text-[#141628] leading-snug tracking-[-0.01em]">
                        {item.organization}
                      </span>
                      <span className="text-[13px] sm:text-[15px] font-normal text-[#6B6967] leading-snug mt-0.5">
                        {item.role}
                      </span>
                    </div>
                  </div>

                  {/* Right: Period + Rotating + / × icon */}
                  <div className="flex items-center gap-4 sm:gap-5 flex-shrink-0">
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
