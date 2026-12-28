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
      className="w-full py-20 sm:py-28 bg-[#050B2E] text-white relative overflow-hidden border-t border-white/10"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 45% at 15% 20%, rgba(28, 56, 198, 0.28) 0%, transparent 65%), radial-gradient(ellipse 55% 40% at 88% 85%, rgba(127, 154, 209, 0.14) 0%, transparent 65%)",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-16">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8C4E4] font-medium block mb-4">
            EXPERIENCE
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] text-white"
          >
            Experience.
          </motion.h2>
        </div>

        <div className="border-t border-white/15">
          {displayExperiences.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group py-8 sm:py-10 border-b border-white/15 flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-12 transition-colors hover:bg-white/[0.04] px-3 sm:px-5 rounded-2xl"
            >
              <div className="max-w-2xl">
                <h3 className="text-xl sm:text-2xl font-medium text-white mb-2.5 group-hover:text-[#C7D4EF] transition-colors">
                  {item.role} at {item.organization}
                </h3>
                <p className="text-sm sm:text-base text-[#B8C4E4] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="text-base sm:text-xl font-medium text-[#8EA6DB] md:text-right whitespace-nowrap self-start md:pt-1">
                {item.period}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-start sm:justify-end">
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] text-sm font-medium transition-colors"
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
