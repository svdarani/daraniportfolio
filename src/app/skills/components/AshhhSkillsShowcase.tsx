"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiLayers,
  FiLayout,
  FiPenTool,
  FiSmile,
  FiStar,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { SkillLogo } from "@/components/Home/SkillLogo";

interface ToolItem {
  name: string;
  emphasized?: boolean;
  usedIn: string;
  category: string;
}

const programmingTools: ToolItem[] = [
  {
    name: "Java",
    emphasized: true,
    usedIn: "B.Tech. AI & DS coursework & OOP fundamentals",
    category: "Languages",
  },
  {
    name: "Python",
    emphasized: true,
    usedIn: "NPTEL: The Joy of Computing Using Python (Oct 2025) & AI & DS",
    category: "Languages",
  },
];

const frontendTools: ToolItem[] = [
  {
    name: "HTML5",
    usedIn: "Responsive websites, Tamirabot & Artza Designs",
    category: "Frontend",
  },
  {
    name: "CSS3",
    usedIn: "Modern layouts, styling & responsive web design",
    category: "Frontend",
  },
  {
    name: "React.js",
    emphasized: true,
    usedIn: "Interactive web apps, Tamirabot & portfolio engineering",
    category: "Frontend",
  },
  {
    name: "Node.js",
    usedIn: "Full-stack coursework & modern JS tooling",
    category: "Frontend",
  },
];

const designTools: ToolItem[] = [
  {
    name: "Figma",
    emphasized: true,
    usedIn: "20+ UI screens at Aakam Shine, Tamirabot & Artza Designs",
    category: "Design",
  },
  {
    name: "Canva",
    usedIn: "100+ promotional designs & social media campaigns",
    category: "Design",
  },
  {
    name: "Adobe Photoshop",
    usedIn: "Event branding for SaaS.Connect 2025 & StartNet Ventures",
    category: "Design",
  },
  {
    name: "Affinity",
    usedIn: "Brand identity, posters & creative direction",
    category: "Design",
  },
];

const databaseTools: ToolItem[] = [
  {
    name: "SQL",
    emphasized: true,
    usedIn: "Relational database coursework & structured data querying",
    category: "Databases",
  },
  {
    name: "Firebase",
    emphasized: true,
    usedIn: "Cloud database & web app integration",
    category: "Databases",
  },
];

const designCapabilities = [
  "UI/UX Design",
  "Brand Identity",
  "Event Branding",
  "Landing Pages",
  "Promotional Design",
];

const softSkills = [
  { label: "Creativity", icon: FiZap },
  { label: "Time Management", icon: FiStar },
  { label: "Problem-Solving", icon: FiCode },
  { label: "Communication", icon: FiSmile },
  { label: "Adaptability", icon: FiLayers },
  { label: "Team Collaboration", icon: FiUsers },
];

const toolGroups: {
  title: string;
  items: ToolItem[];
}[] = [
  {
    title: "UI/UX & Prototyping",
    items: [
      { name: "Figma", usedIn: "UI screens, landing pages & dashboards", category: "Design" },
      { name: "Canva", usedIn: "Fast campaign assets & social creatives", category: "Design" },
    ],
  },
  {
    title: "Visual & Brand Design",
    items: [
      { name: "Adobe Photoshop", usedIn: "Posters, retouching & event creatives", category: "Design" },
      { name: "Affinity", usedIn: "Vector branding & visual communication", category: "Design" },
    ],
  },
  {
    title: "Code & Collaboration",
    items: [
      { name: "VS Code", usedIn: "Daily frontend & Python development", category: "Dev Tools" },
      { name: "GitHub", usedIn: "Version control & project repositories", category: "Dev Tools" },
    ],
  },
  {
    title: "Databases & Backend",
    items: [
      { name: "SQL", usedIn: "Structured relational data management", category: "Databases" },
      { name: "Firebase", usedIn: "Cloud backend & real-time data", category: "Databases" },
    ],
  },
];

/** Minimal crisp wireframe corner illustrations matching ashhh.in/skills */
const ProgrammingWireframe = () => (
  <svg
    viewBox="0 0 280 220"
    fill="none"
    aria-hidden="true"
    className="w-full h-full pointer-events-none"
  >
    <rect x="26" y="24" width="224" height="172" rx="16" stroke="#8B9AAB" strokeOpacity="0.45" strokeWidth="1" />
    <rect x="44" y="42" width="188" height="24" rx="6" stroke="#FACC15" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="58" cy="54" r="3" stroke="#FACC15" strokeOpacity="0.8" strokeWidth="1" />
    <circle cx="70" cy="54" r="3" stroke="#8B9AAB" strokeOpacity="0.6" strokeWidth="1" />
    <path d="M84 96L64 116L84 136M148 96L168 116L148 136M126 88L106 144" stroke="#FACC15" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="48" y1="164" x2="180" y2="164" stroke="#8B9AAB" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="48" y1="178" x2="130" y2="178" stroke="#FACC15" strokeOpacity="0.4" strokeWidth="1" />
  </svg>
);

const FrontendWireframe = () => (
  <svg
    viewBox="0 0 280 220"
    fill="none"
    aria-hidden="true"
    className="w-full h-full pointer-events-none"
  >
    <rect x="22" y="26" width="236" height="168" rx="16" stroke="#8B9AAB" strokeOpacity="0.45" strokeWidth="1" />
    <line x1="22" y1="56" x2="258" y2="56" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
    <rect x="40" y="72" width="112" height="102" rx="10" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1" />
    <rect x="166" y="72" width="72" height="44" rx="8" stroke="#8B9AAB" strokeOpacity="0.45" strokeWidth="1" />
    <rect x="166" y="128" width="72" height="46" rx="8" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" />
    <circle cx="40" cy="41" r="3" stroke="#38BDF8" strokeOpacity="0.85" strokeWidth="1" />
    <circle cx="52" cy="41" r="3" stroke="#8B9AAB" strokeOpacity="0.6" strokeWidth="1" />
    <rect x="70" y="36" width="120" height="10" rx="5" stroke="#8B9AAB" strokeOpacity="0.4" strokeWidth="1" />
  </svg>
);

const DesignWireframe = () => (
  <svg
    viewBox="0 0 280 220"
    fill="none"
    aria-hidden="true"
    className="w-full h-full pointer-events-none"
  >
    <rect x="34" y="26" width="180" height="156" rx="14" stroke="#8B9AAB" strokeOpacity="0.4" strokeWidth="1" />
    <rect x="76" y="54" width="174" height="136" rx="14" stroke="#C084FC" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="4 4" />
    <path d="M98 150C122 86 178 86 218 148" stroke="#C084FC" strokeOpacity="0.75" strokeWidth="1.2" />
    <circle cx="98" cy="150" r="4" fill="#1E1E1E" stroke="#C084FC" strokeWidth="1.2" />
    <circle cx="218" cy="148" r="4" fill="#1E1E1E" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="122" y1="86" x2="178" y2="86" stroke="#8B9AAB" strokeOpacity="0.55" strokeWidth="1" />
    <rect x="146" y="82" width="8" height="8" fill="#1E1E1E" stroke="#C084FC" strokeWidth="1" />
  </svg>
);

const DatabaseWireframe = () => (
  <svg
    viewBox="0 0 280 220"
    fill="none"
    aria-hidden="true"
    className="w-full h-full pointer-events-none"
  >
    <ellipse cx="150" cy="64" rx="76" ry="22" stroke="#F87171" strokeOpacity="0.7" strokeWidth="1.1" />
    <path d="M74 64v46c0 12 34 22 76 22s76-10 76-22V64" stroke="#8B9AAB" strokeOpacity="0.45" strokeWidth="1" />
    <path d="M74 110v46c0 12 34 22 76 22s76-10 76-22v-46" stroke="#F87171" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 4" />
    <circle cx="150" cy="64" r="5" stroke="#F87171" strokeOpacity="0.7" strokeWidth="1" />
  </svg>
);

interface LogoBubbleProps {
  item: ToolItem;
  size: "featured" | "toolkit" | "compact";
  accentRing: string;
  activeName: string | null;
  onSelect: (item: ToolItem) => void;
}

const LogoBubble: React.FC<LogoBubbleProps> = ({
  item,
  size,
  accentRing,
  activeName,
  onSelect,
}) => {
  const isSelected = activeName === item.name;
  const circleSize =
    size === "featured"
      ? item.emphasized
        ? "w-[68px] h-[68px] sm:w-[72px] sm:h-[72px] p-4"
        : "w-[60px] h-[60px] sm:w-[64px] sm:h-[64px] p-3.5"
      : size === "toolkit"
      ? "w-[54px] h-[54px] sm:w-[56px] sm:h-[56px] p-3"
      : "w-[50px] h-[50px] sm:w-[52px] sm:h-[52px] p-3";

  return (
    <li className="min-w-0">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="group/logo flex flex-col items-center gap-2 text-center w-full cursor-pointer focus:outline-none"
        aria-pressed={isSelected}
      >
        <span
          className={`flex items-center justify-center rounded-full bg-[#141414] transition-all duration-200 group-hover/logo:-translate-y-1 group-hover/logo:bg-[#1C1C1C] ${circleSize} ${
            isSelected ? `ring-2 ${accentRing} -translate-y-0.5 bg-[#1C1C1C]` : "ring-1 ring-white/5"
          }`}
        >
          <SkillLogo
            name={item.name}
            darkSurface
            className="w-full h-full object-contain"
          />
        </span>
        <span
          className={`text-[11.5px] leading-[1.3] transition-colors ${
            item.emphasized || isSelected
              ? "text-white font-medium"
              : "text-[#D4D4D4] font-normal group-hover/logo:text-white"
          }`}
        >
          {item.name}
        </span>
      </button>
    </li>
  );
};

export const AshhhSkillsShowcase: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const strokeDash = useTransform(scrollYProgress, [0, 0.9], [0.18, 1]);

  const handleSelect = (item: ToolItem) => {
    setSelectedTool((prev) => (prev?.name === item.name ? null : item));
  };

  return (
    <div className="relative w-full bg-white text-[#141628] overflow-x-clip">
      {/* Scroll-drawn background accent strokes matching ashhh.in/skills */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[560px] pointer-events-none overflow-hidden z-0"
      >
        <svg
          viewBox="0 0 600 420"
          fill="none"
          className="absolute left-0 top-0 w-[min(560px,56vw)] opacity-60 -translate-x-[14%]"
        >
          <motion.path
            d="M-20 40 C 120 10, 180 180, 290 150 C 410 116, 420 310, 560 360"
            stroke="#DCE0EA"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ pathLength: strokeDash }}
          />
          <motion.path
            d="M-10 140 C 140 120, 210 280, 340 240 C 440 210, 490 340, 590 400"
            stroke="#E7EAF2"
            strokeWidth="1"
            strokeLinecap="round"
            style={{ pathLength: strokeDash }}
          />
        </svg>

        <svg
          viewBox="0 0 320 340"
          fill="none"
          className="absolute right-0 top-8 w-[min(320px,32vw)] opacity-60 translate-x-[18%]"
        >
          <motion.path
            d="M320 20 C 180 60, 210 190, 90 220 C 40 232, 20 280, 10 330"
            stroke="#DCE0EA"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ pathLength: strokeDash }}
          />
        </svg>
      </div>

      {/* HERO — kinetic "Everything I build with." inspired by ashhh.in/skills */}
      <section
        ref={heroRef}
        className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24 text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E1E2E3] bg-[#F6F7FA] text-[11px] uppercase tracking-[0.14em] font-medium text-[#4C4D61] mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#3CCD29] animate-pulse" />
          <span>Skills &amp; Expertise</span>
        </motion.div>

        <h1 className="text-[clamp(2.5rem,7.2vw,5.6rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#141628] max-w-[14ch] sm:max-w-none flex flex-wrap items-center justify-center gap-x-[0.26em] gap-y-[0.06em]">
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Everything
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            <span>I</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-[0.68em] h-[0.68em] rounded-full bg-[#141628] text-[#FACC15] animate-[spin_12s_linear_infinite]"
            >
              <FiStar className="w-[0.4em] h-[0.4em] fill-[#FACC15]" />
            </span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            build
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative inline-block"
          >
            with.
            {/* Floating micro tool icons accent matching ashhh.in/skills */}
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex items-center gap-1 absolute -top-2 right-0 text-[#4C4D61]"
            >
              <FiPenTool className="w-3.5 h-3.5" />
              <FiCode className="w-3.5 h-3.5" />
              <FiLayout className="w-3.5 h-3.5" />
            </span>
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[640px] text-[15px] sm:text-[17px] font-normal leading-[1.6] text-[#4C4D61]"
        >
          A collection of technologies, design tools, and disciplines I use to
          craft digital experiences, brand identities, and software products.
        </motion.p>

        {/* Interactive Skill Inspector Bar (updates when clicking any icon!) */}
        <AnimatePresence mode="wait">
          {selectedTool ? (
            <motion.div
              key={selectedTool.name}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-full bg-[#1E1E1E] text-white border border-white/10 shadow-[0_14px_34px_rgba(20,22,40,0.16)] max-w-full"
            >
              <span className="w-7 h-7 rounded-full bg-[#141414] flex items-center justify-center p-1.5 flex-shrink-0">
                <SkillLogo
                  name={selectedTool.name}
                  darkSurface
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="text-sm font-medium">{selectedTool.name}</span>
              <span className="hidden sm:inline text-white/30">·</span>
              <span className="text-xs sm:text-[13px] text-[#D4D4D4]">
                {selectedTool.usedIn}
              </span>
              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="ml-1 text-[11px] px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer transition-colors"
              >
                Clear
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-7 text-[12px] tracking-[0.06em] uppercase text-[#7D8193]"
            >
              Click any tool icon below to see where I use it
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      {/* SHOWCASE SECTIONS matching ashhh.in/skills exact grid structure */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 pb-20 sm:pb-28 flex flex-col gap-14 sm:gap-20">
        {/* 01 — CORE EXPERTISE (2×2 Featured Glow Bento Grid) */}
        <section aria-labelledby="core-expertise-heading" className="flex flex-col gap-6">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B6967] mb-2">
              01
            </p>
            <h2
              id="core-expertise-heading"
              className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em] leading-[1.2] text-[#141628]"
            >
              Core Expertise
            </h2>
            <p className="mt-2 text-[15px] text-[#4C4D61] leading-[1.6]">
              Programming, frontend engineering, UI/UX &amp; graphic design, and
              databases powering real-world projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: UI/UX & Graphic Design (Purple Glow) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden min-h-[300px] sm:min-h-[320px] p-6 sm:p-7 rounded-[20px] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30 hover:shadow-[0_18px_42px_rgba(20,22,40,0.28)]"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 100%, rgba(168, 85, 247, 0.22), transparent 58%), #1E1E1E",
              }}
            >
              <div className="relative z-10 flex flex-col gap-4">
                <ul className="flex flex-wrap gap-4" aria-label="Design Tools">
                  {designTools.map((tool) => (
                    <LogoBubble
                      key={tool.name}
                      item={tool}
                      size="featured"
                      accentRing="ring-purple-400/60"
                      activeName={selectedTool?.name ?? null}
                      onSelect={handleSelect}
                    />
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-2" aria-label="Design capabilities">
                  {designCapabilities.map((cap) => (
                    <li
                      key={cap}
                      className="px-3.5 py-1.5 rounded-full bg-[#141414] text-[#E5E5E5] text-[12.5px] ring-1 ring-white/5 hover:ring-purple-400/35 hover:text-white hover:bg-[#1A1A1A] transition-all cursor-default"
                    >
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 sm:pr-[42%]">
                <h3 className="text-[21px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.3] mb-2">
                  UI/UX &amp; Graphic Design
                </h3>
                <p className="text-[14.5px] sm:text-[15px] text-[#9CA3AF] font-normal leading-[1.6]">
                  Designing intuitive interfaces, brand identities, and 100+
                  promotional creatives across startups, events, and campaigns.
                </p>
              </div>

              <div className="hidden sm:block absolute -right-14 -bottom-4 w-[66%] max-w-[310px] aspect-[5/4] -rotate-12 pointer-events-none">
                <DesignWireframe />
              </div>
            </motion.article>

            {/* Card 2: Frontend Development (Sky Glow) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden min-h-[300px] sm:min-h-[320px] p-6 sm:p-7 rounded-[20px] border border-white/10 text-white flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-[0_18px_42px_rgba(20,22,40,0.28)]"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 100%, rgba(56, 189, 248, 0.2), transparent 58%), #1E1E1E",
              }}
            >
              <ul
                className="relative z-10 grid grid-cols-4 gap-3 sm:gap-4 max-w-[360px]"
                aria-label="Frontend Development"
              >
                {frontendTools.map((tool) => (
                  <LogoBubble
                    key={tool.name}
                    item={tool}
                    size="featured"
                    accentRing="ring-sky-400/60"
                    activeName={selectedTool?.name ?? null}
                    onSelect={handleSelect}
                  />
                ))}
              </ul>

              <div className="relative z-10 sm:pr-[42%]">
                <h3 className="text-[21px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.3] mb-2">
                  Frontend Development
                </h3>
                <p className="text-[14.5px] sm:text-[15px] text-[#9CA3AF] font-normal leading-[1.6]">
                  Building responsive, interactive websites and polished user
                  interfaces with HTML5, CSS3, React.js, and Node.js.
                </p>
              </div>

              <div className="hidden sm:block absolute -right-14 -bottom-10 w-[64%] max-w-[300px] aspect-[5/4] pointer-events-none">
                <FrontendWireframe />
              </div>
            </motion.article>

            {/* Card 3: Programming Languages (Amber Glow) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden min-h-[300px] sm:min-h-[320px] p-6 sm:p-7 rounded-[20px] border border-white/10 text-white flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:shadow-[0_18px_42px_rgba(20,22,40,0.28)]"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 100%, rgba(245, 158, 11, 0.2), transparent 58%), #1E1E1E",
              }}
            >
              <ul className="relative z-10 flex flex-wrap gap-5" aria-label="Programming Languages">
                {programmingTools.map((tool) => (
                  <LogoBubble
                    key={tool.name}
                    item={tool}
                    size="featured"
                    accentRing="ring-amber-400/60"
                    activeName={selectedTool?.name ?? null}
                    onSelect={handleSelect}
                  />
                ))}
              </ul>

              <div className="relative z-10 sm:pr-[42%]">
                <h3 className="text-[21px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.3] mb-2">
                  Programming Languages
                </h3>
                <p className="text-[14.5px] sm:text-[15px] text-[#9CA3AF] font-normal leading-[1.6]">
                  Building programming foundations and problem-solving solutions
                  across Java, Python, and AI &amp; Data Science coursework.
                </p>
              </div>

              <div className="hidden sm:block absolute -right-12 -bottom-16 w-[62%] max-w-[290px] aspect-[5/4] -rotate-12 pointer-events-none">
                <ProgrammingWireframe />
              </div>
            </motion.article>

            {/* Card 4: Databases & Core Foundations (Coral Glow) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden min-h-[300px] sm:min-h-[320px] p-6 sm:p-7 rounded-[20px] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-rose-400/30 hover:shadow-[0_18px_42px_rgba(20,22,40,0.28)]"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 100%, rgba(239, 68, 68, 0.2), transparent 58%), #1E1E1E",
              }}
            >
              <div className="relative z-10 flex flex-col gap-4">
                <ul className="flex flex-wrap gap-5" aria-label="Databases">
                  {databaseTools.map((tool) => (
                    <LogoBubble
                      key={tool.name}
                      item={tool}
                      size="featured"
                      accentRing="ring-rose-400/60"
                      activeName={selectedTool?.name ?? null}
                      onSelect={handleSelect}
                    />
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-2" aria-label="Soft Skills">
                  {softSkills.slice(0, 4).map(({ label, icon: Icon }) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141414] text-[#E5E5E5] text-[12.5px] ring-1 ring-white/5 hover:ring-rose-400/35 hover:text-white hover:bg-[#1A1A1A] transition-all cursor-default"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#9CA3AF]" />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 sm:pr-[42%]">
                <h3 className="text-[21px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.3] mb-2">
                  Databases &amp; Foundations
                </h3>
                <p className="text-[14.5px] sm:text-[15px] text-[#9CA3AF] font-normal leading-[1.6]">
                  Working with SQL and Firebase to support dynamic web
                  applications, paired with strong creative problem-solving.
                </p>
              </div>

              <div className="hidden sm:block absolute -right-10 -bottom-10 w-[56%] max-w-[260px] aspect-[5/4] pointer-events-none">
                <DatabaseWireframe />
              </div>
            </motion.article>
          </div>
        </section>

        {/* 02 — TECHNICAL & CREATIVE TOOLKIT (Exact 6-column grid: 3+3 / 2+2+2) */}
        <section aria-labelledby="toolkit-heading" className="flex flex-col gap-6">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B6967] mb-2">
              02
            </p>
            <h2
              id="toolkit-heading"
              className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em] leading-[1.2] text-[#141628]"
            >
              Creative &amp; Technical Toolkit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Span 3: Design Output */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48 }}
              className="lg:col-span-3 min-h-[240px] p-6 sm:p-7 rounded-[20px] bg-[#1E1E1E] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_16px_40px_rgba(20,22,40,0.22)]"
            >
              <ul className="grid grid-cols-4 gap-3 max-w-[340px]">
                {designTools.map((tool) => (
                  <LogoBubble
                    key={`tk-${tool.name}`}
                    item={tool}
                    size="toolkit"
                    accentRing="ring-purple-400/60"
                    activeName={selectedTool?.name ?? null}
                    onSelect={handleSelect}
                  />
                ))}
              </ul>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em] mb-1.5">
                  Branding &amp; Visual Communication
                </h3>
                <p className="text-[14.5px] text-[#9CA3AF] leading-[1.6]">
                  Event branding, promotional posters, social media creatives,
                  and dashboard interfaces crafted for startups and live events.
                </p>
              </div>
            </motion.article>

            {/* Span 3: Web Stack */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.05 }}
              className="lg:col-span-3 min-h-[240px] p-6 sm:p-7 rounded-[20px] bg-[#1E1E1E] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_16px_40px_rgba(20,22,40,0.22)]"
            >
              <ul className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {[...frontendTools, ...databaseTools].map((tool) => (
                  <LogoBubble
                    key={`wk-${tool.name}`}
                    item={tool}
                    size="toolkit"
                    accentRing="ring-sky-400/60"
                    activeName={selectedTool?.name ?? null}
                    onSelect={handleSelect}
                  />
                ))}
              </ul>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em] mb-1.5">
                  Web Engineering &amp; Data
                </h3>
                <p className="text-[14.5px] text-[#9CA3AF] leading-[1.6]">
                  Combining HTML5, CSS3, React.js, Node.js, SQL, and Firebase to
                  ship fast, responsive web products.
                </p>
              </div>
            </motion.article>

            {/* Span 2: AI & Data Science */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.08 }}
              className="lg:col-span-2 min-h-[220px] p-6 rounded-[20px] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-[0_16px_40px_rgba(20,22,40,0.22)]"
              style={{
                background:
                  "radial-gradient(110% 80% at 0% 0%, rgba(96, 165, 250, 0.16), transparent 55%), #1E1E1E",
              }}
            >
              <ul className="flex flex-wrap gap-2">
                {[
                  "B.Tech. AI & DS (2028)",
                  "CGPA: 7.9",
                  "Python",
                  "NPTEL Certified",
                ].map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#141414] text-[#E5E5E5] text-[12px] ring-1 ring-white/5"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="text-[18px] font-medium tracking-[-0.02em] mb-1">
                  AI &amp; Data Science
                </h3>
                <p className="text-[14px] text-[#9CA3AF] leading-[1.6]">
                  Third-year undergraduate building foundations in Python, data
                  systems, and intelligent software.
                </p>
              </div>
            </motion.article>

            {/* Span 2: Proven Output */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="lg:col-span-2 min-h-[220px] p-6 rounded-[20px] bg-[#1E1E1E] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_16px_40px_rgba(20,22,40,0.22)]"
            >
              <ul className="flex flex-wrap gap-2">
                {[
                  "20+ UI Screens",
                  "100+ Promo Designs",
                  "30+ Venture Creatives",
                  "50+ Graphic Assets",
                ].map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#141414] text-[#E5E5E5] text-[12px] ring-1 ring-white/5"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="text-[18px] font-medium tracking-[-0.02em] mb-1">
                  Real-World Output
                </h3>
                <p className="text-[14px] text-[#9CA3AF] leading-[1.6]">
                  20+ months of hands-on work across Artza Designs, Aakam Shine,
                  Aakam360, and StartNet Ventures.
                </p>
              </div>
            </motion.article>

            {/* Span 2: Soft Skills */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.16 }}
              className="lg:col-span-2 min-h-[220px] p-6 rounded-[20px] bg-[#1E1E1E] border border-white/10 text-white flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_16px_40px_rgba(20,22,40,0.22)]"
            >
              <ul className="flex flex-wrap gap-2">
                {softSkills.map(({ label }) => (
                  <li
                    key={`ss-${label}`}
                    className="px-3 py-1.5 rounded-full bg-[#141414] text-[#E5E5E5] text-[12px] ring-1 ring-white/5"
                  >
                    {label}
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="text-[18px] font-medium tracking-[-0.02em] mb-1">
                  Soft Skills
                </h3>
                <p className="text-[14px] text-[#9CA3AF] leading-[1.6]">
                  Managing multiple client projects, collaborating with teams,
                  and communicating ideas clearly.
                </p>
              </div>
            </motion.article>
          </div>
        </section>

        {/* 03 — TOOLS & WORKFLOW (Exact 4-column dark panel matching .skills_toolsPanel) */}
        <section aria-labelledby="tools-heading" className="flex flex-col gap-6">
          <div className="max-w-[640px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B6967] mb-2">
              03
            </p>
            <h2
              id="tools-heading"
              className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em] leading-[1.2] text-[#141628]"
            >
              Tools &amp; Workflow
            </h2>
            <p className="mt-2 text-[15px] text-[#4C4D61] leading-[1.6]">
              Platforms used throughout design, development, version control,
              and delivery.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-[20px] bg-[#1E1E1E] border border-white/10 text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {toolGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h3 className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#A3A3A3]">
                  {group.title}
                </h3>
                <ul className="grid grid-cols-2 gap-3">
                  {group.items.map((tool) => (
                    <LogoBubble
                      key={`tg-${group.title}-${tool.name}`}
                      item={tool}
                      size="compact"
                      accentRing="ring-white/40"
                      activeName={selectedTool?.name ?? null}
                      onSelect={handleSelect}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — 3-Column Editorial Pillars (matching bottom section of ashhh.in/skills) */}
        <section className="pt-10 border-t border-[#E1E2E3]">
          <div className="max-w-[760px] mb-12">
            <h2 className="text-[clamp(28px,2.8vw,44px)] font-medium tracking-[-0.025em] leading-[1.12] text-[#141628] mb-4">
              Combining Design &amp; Frontend Engineering
            </h2>
            <p className="text-[16px] sm:text-[18px] text-[#4C4D61] leading-[1.6]">
              From brand identities and promotional campaigns to responsive web
              interfaces, every project balances visual craft with practical
              execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                number: "01",
                icon: FiPenTool,
                title: "Designing",
                text: "Creating clean visual identities, promotional designs, event branding, and intuitive UI screens focused on clarity and audience engagement.",
              },
              {
                number: "02",
                icon: FiCode,
                title: "Developing",
                text: "Building responsive websites and interactive frontends using HTML5, CSS3, React.js, Node.js, SQL, and Firebase.",
              },
              {
                number: "03",
                icon: FiDatabase,
                title: "The Ultimate Blend",
                text: "Bridging graphic design, UI/UX thinking, and AI & Data Science foundations to deliver cohesive digital products end-to-end.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pt-8 border-t border-[#D3D5DD]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-mono text-[#7D8193]">
                    {item.number}
                  </span>
                  <item.icon className="w-4 h-4 text-[#4C4D61]" />
                </div>
                <h3 className="text-[22px] sm:text-[24px] font-medium text-[#141628] tracking-[-0.015em] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#4C4D61] leading-[1.6]">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141628] text-white hover:bg-[#2A2D45] text-sm font-medium transition-colors"
            >
              <span>View Projects</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F3F4F7] border border-[#E1E2E3] text-[#141628] hover:bg-white hover:border-[#C4C7D4] text-sm font-medium transition-colors"
            >
              <span>View Resume</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AshhhSkillsShowcase;
