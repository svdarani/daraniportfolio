"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

export const CreativeDeveloperPillars: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full py-24 sm:py-32 bg-white dark:bg-black text-neutral-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header Block */}
        <div className="max-w-4xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-debata text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-neutral-950 dark:text-white leading-[1.08]">
              Skills.
            </h2>
          </motion.div>
        </div>

        {/* Exact Skill Categories from Resume Doc */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative pt-6 flex flex-col justify-start group"
            >
              {/* Category Number */}
              <div className="text-xs sm:text-sm font-mono text-neutral-400 dark:text-neutral-500 mb-4 tracking-wider">
                {category.id}
              </div>

              {/* Minimal Border Line */}
              <div className="w-full border-t border-neutral-200 dark:border-white/15 mb-6 group-hover:border-black dark:group-hover:border-white/40 transition-colors duration-300" />

              {/* Title */}
              <h3 className="font-debata text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-5 tracking-tight">
                {category.title}
              </h3>

              {/* Exact Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-modernist font-medium bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-white/10"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
