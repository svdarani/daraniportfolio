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
      className="cobalt-atmosphere w-full py-24 sm:py-32 text-white relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header Block matching reference Services layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/80 font-medium block mb-4">
              SKILLS
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] text-white leading-[1.06]">
              Skills.
            </h2>
          </motion.div>

          <Link
            href="/skills"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] text-sm font-medium transition-colors w-fit"
          >
            <span>Explore Skills</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Reference-matched White + Periwinkle Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {skillCategories.map((category, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`p-7 sm:p-8 rounded-[28px] flex flex-col justify-between min-h-[280px] transition-all duration-300 ${
                  isPrimary
                    ? "bg-white text-[#070B1E] shadow-[0_24px_60px_rgba(5,11,46,0.3)]"
                    : "bg-[#7F9AD1]/75 backdrop-blur-md text-white border border-white/25 hover:bg-[#8DA7DC]/85"
                }`}
              >
                <div>
                  <div
                    className={`text-xs tracking-[0.14em] mb-4 ${
                      isPrimary ? "text-[#0F2BD8]" : "text-white/80"
                    }`}
                  >
                    {category.id}
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-medium mb-5 tracking-tight ${
                      isPrimary ? "text-[#070B1E]" : "text-white"
                    }`}
                  >
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-medium ${
                          isPrimary
                            ? "bg-[#EEF1F8] text-[#070B1E]"
                            : "bg-white/20 text-white"
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
