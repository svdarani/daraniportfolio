"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { skillCategories } from "@/data/skills";

export const CreativeDeveloperPillars: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full py-24 sm:py-32 bg-[#F6F7FA] text-[#141628] border-t border-[#E1E2E3]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[12px] uppercase tracking-[0.02em] leading-[1.2] text-[#6B6967] font-normal block mb-2">
              SKILLS
            </span>
            <h2 className="text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#141628]">
              Skills
            </h2>
          </motion.div>

          <Link
            href="/skills"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#141628] border border-[#E1E2E3] hover:bg-[#141628] hover:text-white text-sm font-medium transition-colors w-fit"
          >
            <span>Explore Skills</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`p-7 sm:p-8 rounded-[26px] flex flex-col justify-between min-h-[260px] border transition-all duration-300 hover:-translate-y-1 ${
                idx === 0
                  ? "bg-[#141628] text-white border-[#141628] shadow-[0_18px_44px_rgba(20,22,40,0.16)]"
                  : "bg-white text-[#141628] border-[#E1E2E3] shadow-[0_8px_24px_rgba(20,22,40,0.04)] hover:border-[#C9CAD6]"
              }`}
            >
              <div>
                <div
                  className={`text-xs tracking-[0.14em] mb-4 ${
                    idx === 0 ? "text-white/60" : "text-[#6B6967]"
                  }`}
                >
                  {category.id}
                </div>

                <h3
                  className={`text-[20px] leading-[1.25] tracking-[-0.015em] font-medium mb-4 ${
                    idx === 0 ? "text-white" : "text-[#141628]"
                  }`}
                >
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-medium ${
                        idx === 0
                          ? "bg-white/15 text-white"
                          : "bg-[#F3F4F7] text-[#141628] border border-[#E1E2E3]"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
