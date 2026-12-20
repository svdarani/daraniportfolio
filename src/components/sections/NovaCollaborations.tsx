"use client";

import React from "react";
import { motion } from "framer-motion";
import { NovaSectionHeader } from "../ui/NovaSectionHeader";

const collaborations = [
  {
    organization: "Aakam Shine Incubation Centre",
    role: "UI/UX & Branding Intern",
    period: "Nov 2025 – Jan 2026",
    type: "Internship",
    description:
      "Designed 20+ UI screens and digital assets, including website layouts, landing pages, registration forms, and dashboard interfaces. Created 100+ promotional designs and branding materials.",
    focus: ["UI/UX Design", "Branding", "Promotional Design"],
  },
  {
    organization: "Aakam360 Venture Studio",
    role: "Venture Branding & Design Intern",
    period: "Sep 2025 – Oct 2025",
    type: "Internship",
    description:
      "Created 30+ branding and marketing creatives for startup initiatives, venture programs, and promotional campaigns.",
    focus: ["Branding", "Event Branding", "Social Media"],
  },
  {
    organization: "StartNet Ventures Pvt. Ltd.",
    role: "Graphic Designer Intern",
    period: "Jan 2025 – Apr 2025",
    type: "Internship",
    description:
      "Designed 50+ creative assets, including promotional posters, social media graphics, and marketing materials for digital campaigns.",
    focus: ["Graphic Design", "Brand Identity", "Visual Communication"],
  },
  {
    organization: "Artza Designs",
    role: "Design Strategist & Founder",
    period: "Apr 2025 – Present",
    type: "Venture",
    description:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
    focus: ["Creative Strategy", "UI/UX Design", "Website Development"],
  },
  {
    organization: "SaaS.Connect 2025",
    role: "Event Branding & Graphic Design",
    period: "2025",
    type: "Project",
    description:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
    focus: ["Event Branding", "Graphic Design", "Promotional Posters"],
  },
  {
    organization: "The NEXT Startup Summit 2026",
    role: "Event Branding & Creative Design",
    period: "2026",
    type: "Project",
    description:
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
    focus: ["Website Design", "Event Promotions", "Visual Content"],
  },
];

export const NovaCollaborations: React.FC = () => {
  return (
    <section className="section-contain py-24 sm:py-32 bg-white dark:bg-black relative transition-colors">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <NovaSectionHeader
          eyebrow="COLLABORATIONS"
          titleStart="Collaborations &amp;"
          titleHighlight="Creative Ecosystem"
          description="Verified organizational engagements, incubation partnerships, event roles, and ecosystem contributions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {collaborations.map((collab) => (
            <motion.div
              key={collab.organization}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="p-8 rounded-3xl bg-neutral-50 dark:bg-[#121212] border border-neutral-200 dark:border-white/10 hover:border-black/50 dark:hover:border-white/50 transition-colors duration-300 shadow-sm flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-200 dark:border-white/10">
                  <span className="text-[11px] font-modernist uppercase tracking-wider text-neutral-900 dark:text-neutral-300 font-semibold">
                    {collab.type}
                  </span>
                  <span className="text-xs font-modernist text-neutral-400 dark:text-neutral-500">
                    {collab.period}
                  </span>
                </div>

                <h3 className="font-modernist text-lg font-bold text-neutral-950 dark:text-white mb-1 group-hover:text-black dark:group-hover:text-white transition-colors">
                  {collab.organization}
                </h3>

                <div className="text-xs font-modernist text-neutral-800 dark:text-neutral-200 font-semibold mb-4">
                  {collab.role}
                </div>

                <p className="font-modernist text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 font-normal">
                  {collab.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-white/10 flex flex-wrap gap-1.5">
                {collab.focus.map((f) => (
                  <span
                    key={f}
                    className="px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-[#0a0a0a] text-[10px] font-modernist text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 transition-colors"
                  >
                    {f}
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

