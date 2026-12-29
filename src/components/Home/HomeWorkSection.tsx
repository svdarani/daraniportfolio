"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projectsData, ProjectItem } from "@/data/projects";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiX,
} from "react-icons/fi";

function CaseStudyModal({
  project,
  index,
  total,
  onClose,
  onNavigate,
}: {
  project: ProjectItem | null;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % total);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + total) % total);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, index, total, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#03071C]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-[30px] bg-white text-[#070B1E] shadow-[0_32px_90px_rgba(3,7,28,0.55)] relative"
          >
            {/* Top visual banner */}
            <div className="relative aspect-[16/9] w-full bg-[#060E3A] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B2E]/75 via-transparent to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <span className="inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-medium mb-2">
                    {project.year} · {project.filterCategory}
                  </span>
                  <h2
                    id="case-study-modal-title"
                    className="text-2xl sm:text-4xl font-medium tracking-tight"
                  >
                    {project.title}
                  </h2>
                </div>
                <span className="text-xs text-white/80">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-9 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-2">
                  {project.subtitle || project.role}
                </p>
                <p className="text-base sm:text-lg text-[#36415F] leading-relaxed">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.features && project.features.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#0F2BD8]/10 text-[#0F2BD8] flex items-center justify-center flex-shrink-0">
                        <FiCheck className="w-3 h-3" />
                      </span>
                      <span className="text-sm text-[#1A2444] leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tools */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#EEF1F8] text-[#070B1E] text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer controls */}
              <div className="pt-5 border-t border-[#E3E8F4] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate((index - 1 + total) % total)}
                    aria-label="Previous case study"
                    className="w-10 h-10 rounded-full border border-[#C7D4EF] hover:bg-[#070B1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((index + 1) % total)}
                    aria-label="Next case study"
                    className="w-10 h-10 rounded-full border border-[#C7D4EF] hover:bg-[#070B1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors"
                >
                  <span>Open full page</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const HomeWorkSection: React.FC = () => {
  const featuredProjects = projectsData.filter((p) => p.featured);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <section
        id="works"
        aria-label="Case studies"
        className="relative w-full bg-[#050B2E] text-white py-20 sm:py-28 border-t border-white/10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 48% at 50% 0%, rgba(30, 58, 212, 0.32) 0%, transparent 65%)",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8C4E4] font-medium block mb-3">
                CASE STUDIES
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] text-white">
                Case studies
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] hover:bg-[#DCE4F5] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>All projects</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* EXACT aboichuk.com 2-Column 4:3 Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {featuredProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative block w-full text-left aspect-[4/3] rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#0A1552] border border-white/15 cursor-pointer shadow-[0_24px_60px_rgba(3,7,28,0.45)]"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Bottom Gradient Scrim matching aboichuk.com */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#050B2E]/90 via-[#050B2E]/35 to-transparent pointer-events-none"
                />

                {/* Top-Right Signature Radial Clip-Path "Case study ↗" Hover Pill */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 h-9 pl-3.5 pr-2.5 rounded-full bg-white text-[#070B1E] text-xs font-medium shadow-md [clip-path:circle(0px_at_100%_0)] group-hover:[clip-path:circle(150%_at_100%_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <span>Case study</span>
                  <FiArrowUpRight className="w-4 h-4 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
                </span>

                {/* Bottom Caption Bar matching fl-cap */}
                <span className="absolute left-6 right-5 bottom-5 z-10 flex items-end justify-between gap-4">
                  <span className="text-xl sm:text-2xl lg:text-[28px] font-normal tracking-[-0.03em] leading-none text-white">
                    {project.title}
                  </span>

                  <span className="flex flex-col items-end gap-1.5 flex-shrink-0">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] sm:text-xs font-medium text-white leading-none">
                      {project.filterCategory}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] sm:text-xs font-medium text-white leading-none">
                      {project.year}
                    </span>
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Case Study Viewer Modal */}
      <CaseStudyModal
        project={selectedIndex !== null ? featuredProjects[selectedIndex] : null}
        index={selectedIndex ?? 0}
        total={featuredProjects.length}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(nextIdx) => setSelectedIndex(nextIdx)}
      />
    </>
  );
};

export default HomeWorkSection;
