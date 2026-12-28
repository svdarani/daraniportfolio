"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projectsData, ProjectItem } from "@/data/projects";
import {
  FiArrowDown,
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";

function ProjectBrowserCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const isLightTheme = index % 2 === 0;
  const highlights = (project.features ?? project.tags).slice(0, 4);
  const stack = project.technologies.slice(0, 5);

  return (
    <div
      className={`rounded-[26px] sm:rounded-[34px] overflow-hidden border transition-all duration-500 ${
        isLightTheme
          ? "bg-white text-[#070B1E] border-white shadow-[0_24px_60px_rgba(5,11,46,0.35)]"
          : "bg-[#7F9AD1]/85 backdrop-blur-xl text-white border-white/25 shadow-[0_24px_60px_rgba(5,11,46,0.3)]"
      }`}
    >
      {/* Minimal Browser Chrome Bar */}
      <div
        className={`flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 sm:py-4 border-b ${
          isLightTheme
            ? "border-[#E3E8F4] bg-[#F4F6FB]"
            : "border-white/20 bg-white/[0.08]"
        }`}
      >
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isLightTheme ? "bg-[#C7D4EF]" : "bg-white/40"
            }`}
          />
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isLightTheme ? "bg-[#C7D4EF]" : "bg-white/40"
            }`}
          />
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isLightTheme ? "bg-[#C7D4EF]" : "bg-white/40"
            }`}
          />
        </div>

        <div
          className={`flex-1 max-w-[300px] mx-auto px-3.5 py-1 rounded-full text-[11px] truncate text-center ${
            isLightTheme
              ? "bg-white text-[#5D6884] border border-[#DCE3F2]"
              : "bg-white/15 text-white/90 border border-white/20"
          }`}
        >
          /projects/{project.slug}
        </div>

        <span
          className={`text-[11px] flex-shrink-0 ${
            isLightTheme ? "text-[#7A86A3]" : "text-white/75"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Inner Editorial Preview */}
      <div className="p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 sm:gap-8">
        <div>
          <p
            className={`text-[11px] uppercase tracking-[0.16em] mb-3 ${
              isLightTheme ? "text-[#0F2BD8]" : "text-white/85"
            }`}
          >
            {project.subtitle || project.category}
          </p>
          <p
            className={`text-lg sm:text-xl lg:text-[22px] font-medium leading-[1.35] tracking-[-0.02em] ${
              isLightTheme ? "text-[#070B1E]" : "text-white"
            }`}
          >
            {project.problem || project.description}
          </p>
        </div>

        {/* Highlights Grid */}
        {highlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className={`flex items-start gap-2.5 p-3.5 sm:p-4 rounded-2xl border ${
                  isLightTheme
                    ? "bg-[#F4F6FB] border-[#DCE3F2]"
                    : "bg-white/10 border-white/20"
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isLightTheme
                      ? "bg-[#0F2BD8]/10 text-[#0F2BD8]"
                      : "bg-white text-[#070B1E]"
                  }`}
                >
                  <FiCheck className="w-3 h-3" />
                </span>
                <span
                  className={`text-xs sm:text-[13px] leading-snug font-medium ${
                    isLightTheme ? "text-[#1A2444]" : "text-white"
                  }`}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack + Actions Footer */}
        <div
          className={`pt-5 border-t flex flex-wrap items-center justify-between gap-4 ${
            isLightTheme ? "border-[#E3E8F4]" : "border-white/20"
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {stack.map((tech) => (
              <span
                key={tech}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                  isLightTheme
                    ? "bg-[#E8ECF6] text-[#1A2444]"
                    : "bg-white/20 text-white"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                  isLightTheme
                    ? "border-[#C7D4EF] text-[#070B1E] hover:bg-[#070B1E] hover:text-white"
                    : "border-white/40 text-white hover:bg-white hover:text-[#070B1E]"
                }`}
              >
                <FiGithub className="w-4 h-4" />
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target={project.links.live.startsWith("http") ? "_blank" : undefined}
                rel={
                  project.links.live.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={`${project.title} live link`}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                  isLightTheme
                    ? "border-[#C7D4EF] text-[#070B1E] hover:bg-[#070B1E] hover:text-white"
                    : "border-white/40 text-white hover:bg-white hover:text-[#070B1E]"
                }`}
              >
                <FiExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                isLightTheme
                  ? "bg-[#070B1E] text-white hover:bg-[#0F2BD8]"
                  : "bg-white text-[#070B1E] hover:bg-[#E8ECF6]"
              }`}
            >
              <span>View Case Study</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export const HomeWorkSection: React.FC = () => {
  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const updateActiveProject = () => {
      const focalY = window.innerHeight * 0.42;
      let nextIdx = 0;
      let closestDist = Infinity;

      projectRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom >= focalY) {
          nextIdx = idx;
          closestDist = -1;
        } else if (closestDist !== -1) {
          const centerDist = Math.abs((rect.top + rect.bottom) / 2 - focalY);
          if (centerDist < closestDist) {
            closestDist = centerDist;
            nextIdx = idx;
          }
        }
      });

      setActiveIndex(nextIdx);
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        updateActiveProject();
        rafRef.current = null;
      });
    };

    updateActiveProject();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [featuredProjects.length]);

  const scrollToProject = (index: number) => {
    const clamped = Math.max(0, Math.min(featuredProjects.length - 1, index));
    setActiveIndex(clamped);
    const el = projectRefs.current[clamped];
    if (!el) return;
    const targetTop = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const activeProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  if (!activeProject) return null;

  return (
    <section
      id="works"
      className="relative w-full bg-[#060D38] text-white py-16 sm:py-24 lg:py-28 border-t border-white/10"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 50% at 75% 20%, rgba(30, 58, 212, 0.35) 0%, transparent 65%), radial-gradient(ellipse 60% 45% at 15% 85%, rgba(127, 154, 209, 0.16) 0%, transparent 65%)",
      }}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Eyebrow Bar matching reference video */}
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-neutral-300 font-semibold">
              OUR CASES
            </span>
            <span className="hidden sm:inline-block w-8 h-px bg-white/20" />
            <span className="hidden sm:inline-block text-[11px] font-mono text-neutral-500">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(featuredProjects.length).padStart(2, "0")}
            </span>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-modernist font-medium text-neutral-300 hover:text-white transition-colors"
          >
            <span>All Projects</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP STICKY SPLIT SHOWCASE (lg and up)                         */}
        {/* Left: Sticky details panel that swaps smoothly as you scroll      */}
        {/* Right: Vertically stacked large rounded project showcase cards    */}
        {/* ================================================================= */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 min-h-[calc(100vh-8rem)] max-h-[760px] flex flex-col justify-between py-2">
            {/* Active Project Animated Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Tag Pills Row */}
                <div className="flex flex-wrap items-center gap-2 mb-7">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/25 bg-white/[0.06] text-xs font-medium text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7F9AD1]" />
                    {activeProject.filterCategory}
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/20 bg-white/[0.03] text-xs font-medium text-neutral-200">
                    {activeProject.year}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/15 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                    {activeProject.category}
                  </span>
                </div>

                {/* Main Editorial Headline */}
                <h2 className="font-debata text-4xl xl:text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-white mb-5">
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="hover:text-neutral-300 transition-colors"
                  >
                    {activeProject.title}
                  </Link>
                  {activeProject.subtitle && (
                    <span className="block text-2xl xl:text-[28px] font-semibold text-neutral-400 leading-[1.2] mt-2 tracking-[-0.02em]">
                      {activeProject.subtitle}
                    </span>
                  )}
                </h2>

                {/* Highlight / Outcome Block */}
                <div className="mt-6 pt-6 border-t border-white/10 max-w-md">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-debata text-sm font-bold tracking-wide text-white uppercase">
                      {activeProject.result ? "Outcome" : "Overview"}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#7F9AD1]" />
                    <span className="text-[11px] font-mono text-neutral-400">
                      {activeProject.status || "Featured Work"}
                    </span>
                  </div>
                  <p className="font-modernist text-[15px] leading-relaxed text-neutral-300 font-normal">
                    {activeProject.result || activeProject.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Row: Role / Owner + Up/Down Project Navigation Arrows */}
            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/20 flex-shrink-0 bg-neutral-900">
                  <Image
                    src="/images/darani-avatar.png"
                    alt="Darani Viswanathan"
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`meta-${activeProject.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="min-w-0"
                  >
                    <div className="font-debata text-[15px] font-semibold text-white truncate">
                      {activeProject.role}
                    </div>
                    <div className="text-xs font-modernist text-neutral-400 truncate">
                      Darani Viswanathan · {activeProject.year}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Up / Down Case Study Switcher matching reference video */}
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="w-11 h-11 rounded-full border border-white/40 bg-transparent hover:bg-white/15 flex items-center justify-center text-white transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FiArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex + 1)}
                  disabled={activeIndex === featuredProjects.length - 1}
                  aria-label="Next project"
                  className="w-11 h-11 rounded-full bg-white hover:bg-[#DCE4F5] flex items-center justify-center text-[#070B1E] transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <FiArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Vertically Stacked Large Showcase Cards */}
          <div className="lg:col-span-7 flex flex-col gap-20 xl:gap-24">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  projectRefs.current[idx] = el;
                }}
                className="flex flex-col gap-6 scroll-mt-24"
              >
                {/* Primary Visual Showcase Card */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block aspect-[16/10] w-full rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#121316] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    sizes="(max-width: 1400px) 60vw, 800px"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Hover Action Pill */}
                  <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <FiArrowUpRight className="w-5 h-5" />
                  </div>
                </Link>

                {/* Secondary Browser-Framed Editorial Card (recreates video's multi-card scroll depth) */}
                <ProjectBrowserCard project={project} index={idx} />
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* MOBILE & TABLET STACKED LAYOUT (< lg)                             */}
        {/* ================================================================= */}
        <div className="lg:hidden flex flex-col gap-14 sm:gap-16">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx === 0 ? 0 : 0.04 }}
              className="flex flex-col gap-5 pb-12 border-b border-white/10 last:border-b-0 last:pb-0"
            >
              {/* Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/25 bg-white/[0.06] text-[11px] font-medium text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7F9AD1]" />
                  {project.filterCategory}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 text-[11px] font-medium text-neutral-300">
                  {project.year}
                </span>
              </div>

              {/* Title + Subtitle */}
              <div>
                <h2 className="font-debata text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="font-debata text-base sm:text-lg font-medium text-neutral-400 mt-1">
                    {project.subtitle}
                  </p>
                )}
              </div>

              {/* Image Card */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/10] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#121316] border border-white/10"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </Link>

              {/* Description / Outcome */}
              <p className="font-modernist text-sm sm:text-base text-neutral-300 leading-relaxed">
                {project.result || project.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
                    <Image
                      src="/images/darani-avatar.png"
                      alt="Darani Viswanathan"
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-white truncate">
                      {project.role}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate">
                      {project.status || project.year}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#070B1E] text-xs font-medium flex-shrink-0 hover:bg-[#DCE4F5] transition-colors"
                >
                  <span>Case Study</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Explore All Link */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-neutral-400 font-modernist">
            Showing {featuredProjects.length} projects.
          </p>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] text-sm font-medium hover:bg-[#DCE4F5] transition-all"
          >
            <span>Explore All Projects &amp; Case Studies</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeWorkSection;
