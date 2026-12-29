"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { experiencesData } from "@/data/experience";
import { FiArrowUpRight } from "react-icons/fi";

export const ExperienceSection: React.FC = () => {
  const displayExperiences = experiencesData.filter(
    (e) => e.type !== "Education"
  );

  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-28 bg-white text-[#141628] border-t border-[#E1E2E3]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-16">
          <span className="text-[12px] uppercase tracking-[0.02em] leading-[1.2] text-[#6B6967] font-normal block mb-2">
            EXPERIENCE
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#141628]"
          >
            Experience
          </motion.h2>
        </div>

        <div className="border-t border-[#E1E2E3]">
          {displayExperiences.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group py-8 sm:py-10 border-b border-[#E1E2E3] flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-12 transition-colors hover:bg-[#F6F7FA] px-3 sm:px-5 rounded-2xl"
            >
              <div className="max-w-2xl">
                <h3 className="text-[20px] leading-[1.25] tracking-[-0.015em] font-medium text-[#141628] mb-2">
                  {item.role} at {item.organization}
                </h3>
                <p className="text-[clamp(16px,0.2vw+15.4px,17px)] text-[#4C4D61] leading-[1.6] tracking-[0.003em] font-normal">
                  {item.description}
                </p>
              </div>

              <div className="text-[15px] leading-[1.25] tracking-[-0.006em] font-medium text-[#4C4D61] md:text-right whitespace-nowrap self-start md:pt-1">
                {item.period}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-start sm:justify-end">
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141628] text-white hover:bg-[#2A2D45] text-sm font-medium transition-colors"
          >
            <span>View Full Journey &amp; Credentials</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
