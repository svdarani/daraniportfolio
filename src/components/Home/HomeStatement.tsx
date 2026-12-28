"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { profileData } from "@/data/profile";

export const HomeStatement: React.FC = () => {
  return (
    <section
      id="about"
      className="navy-surface w-full py-20 sm:py-28 md:py-32 text-white relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Summary Lead */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#B8C4E4] font-medium mb-5">
              ABOUT
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-[42px] lg:text-[44px] font-medium leading-[1.22] tracking-[-0.025em] text-white">
              {profileData.shortBio}
            </h2>
          </motion.div>

          {/* Right Column: Supporting Summary + Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-8 pt-6"
          >
            <p className="text-base sm:text-lg text-[#B8C4E4] leading-relaxed max-w-md lg:text-right font-normal">
              Skilled in creating responsive websites, designing user-friendly interfaces, and developing creative digital solutions using modern design and development tools. Experienced in working on real-world projects, collaborating with teams, and managing multiple tasks effectively.
            </p>

            <Link
              href="/about"
              data-cursor="LINK"
              className="group inline-flex items-center gap-3 text-sm sm:text-base font-medium text-white transition-colors"
            >
              <span className="px-5 py-2.5 rounded-full bg-white text-[#070B1E] group-hover:bg-[#DCE4F5] transition-colors shadow-[0_8px_24px_rgba(5,11,46,0.3)]">
                More about Darani
              </span>

              <motion.div
                whileHover={{ scale: 1.08, rotate: 45 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="w-11 h-11 rounded-full bg-white text-[#070B1E] flex items-center justify-center group-hover:bg-[#7F9AD1] group-hover:text-white transition-colors duration-300 shadow-sm"
              >
                <FiArrowUpRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
