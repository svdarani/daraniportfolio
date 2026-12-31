"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { projectsData } from "@/data/projects";
import { experiencesData } from "@/data/experience";
import { SpotlightButton } from "@/components/ui/SpotlightButton";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiX,
} from "react-icons/fi";

interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  badgeTop: string;
  badgeBottom: string;
  description: string;
  highlights: string[];
  tags: string[];
  image?: string;
  href: string;
  liveUrl?: string;
  accentClass: string;
  lightCard?: boolean;
}

function CaseStudyModal({
  item,
  index,
  total,
  onClose,
  onNavigate,
}: {
  item: ShowcaseItem | null;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  useEffect(() => {
    if (!item) return;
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
  }, [item, index, total, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {item && (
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
            key={item.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-[30px] bg-white text-[#070B1E] shadow-[0_32px_90px_rgba(3,7,28,0.55)] relative"
          >
            <div className={`relative aspect-[16/9] w-full overflow-hidden ${item.accentClass}`}>
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B2E]/85 via-[#050B2E]/20 to-transparent" />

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
                    {item.badgeTop} · {item.badgeBottom}
                  </span>
                  <h2
                    id="case-study-modal-title"
                    className="text-2xl sm:text-4xl font-medium tracking-tight"
                  >
                    {item.title}
                  </h2>
                </div>
                <span className="text-xs text-white/80">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-9 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#0F2BD8] font-medium mb-2">
                  {item.subtitle}
                </p>
                <p className="text-base sm:text-lg text-[#36415F] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.highlights.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F4F6FB] border border-[#DCE3F2]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#0F2BD8]/10 text-[#0F2BD8] flex items-center justify-center flex-shrink-0">
                        <FiCheck className="w-3 h-3" />
                      </span>
                      <span className="text-sm text-[#1A2444] leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#EEF1F8] text-[#070B1E] text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-5 border-t border-[#E3E8F4] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate((index - 1 + total) % total)}
                    aria-label="Previous item"
                    className="w-10 h-10 rounded-full border border-[#C7D4EF] hover:bg-[#070B1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((index + 1) % total)}
                    aria-label="Next item"
                    className="w-10 h-10 rounded-full border border-[#C7D4EF] hover:bg-[#070B1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3F4F7] border border-[#E1E2E3] hover:bg-[#141628] hover:text-white text-[#141628] text-sm font-medium transition-colors"
                    >
                      <span>Live site</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-sm font-medium transition-colors"
                  >
                    <span>Open full page</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const HomeWorkSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // 100% real data from Google Doc: 2 Featured Projects + 4 Experience Showcases behind "Show more" fold
  const allItems = useMemo<ShowcaseItem[]>(() => {
    const projectCards: ShowcaseItem[] = projectsData.map((p, idx) => ({
      id: p.id,
      title: p.title,
      subtitle: p.subtitle || p.role,
      badgeTop: p.filterCategory,
      badgeBottom: p.year,
      description: p.longDescription || p.description,
      highlights: p.features || [],
      tags: p.technologies,
      image: p.image,
      href: `/projects/${p.slug}`,
      liveUrl: p.links?.live,
      accentClass:
        idx % 2 === 0
          ? "bg-gradient-to-br from-[#0F2BD8] to-[#050B2E]"
          : "bg-gradient-to-br from-[#7F9AD1] to-[#0A1552]",
    }));

    const expStyles = [
      "bg-gradient-to-br from-[#7F9AD1] via-[#4167D8] to-[#0A1552]",
      "bg-gradient-to-br from-[#0F2BD8] via-[#1C3BE2] to-[#071042]",
      "bg-gradient-to-br from-[#1B36C4] via-[#4E74D8] to-[#060E3A]",
      "bg-gradient-to-br from-[#0A1552] via-[#2845EC] to-[#7F9AD1]",
    ];

    const experienceCards: ShowcaseItem[] = experiencesData
      .filter((e) => e.type !== "Education" && e.id !== "artza-designs")
      .map((e, idx) => ({
        id: e.id,
        title: e.organization,
        subtitle: `${e.role} · ${e.period}`,
        badgeTop: e.type,
        badgeBottom: e.period,
        description: e.description,
        highlights: e.responsibilities,
        tags: e.skills,
        href: "/experience",
        accentClass: expStyles[idx % expStyles.length],
      }));

    return [...projectCards, ...experienceCards];
  }, []);

  const visibleItems = expanded ? allItems : allItems.slice(0, 4);

  return (
    <>
      <section
        id="works"
        aria-label="Case studies"
        className="relative w-full bg-white text-[#141628] py-20 sm:py-24 border-t border-[#E1E2E3]"
      >
        <div className="max-w-[1440px] mx-auto px-2 sm:px-3 lg:px-4">
          {/* Header Row */}
          <div className="px-3 sm:px-5 flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-[12px] uppercase tracking-[0.02em] leading-[1.2] text-[#6B6967] font-normal block mb-2">
                CASE STUDIES &amp; WORK
              </span>
              <h2 className="text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#141628]">
                Case studies
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3F4F7] text-[#141628] border border-[#E1E2E3] hover:bg-[#141628] hover:text-white text-[14px] leading-none font-medium transition-colors"
            >
              <span>All projects</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* FOLD CONTAINER (exact aboichuk.com .fl-fold frosted blur peek + Show more!) */}
          <div className="relative">
            <motion.div
              layout
              id="fl-grid"
              className={`grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-2.5 transition-all duration-700 ${
                !expanded ? "max-h-[760px] sm:max-h-[840px] overflow-hidden" : ""
              }`}
            >
              <AnimatePresence initial={false}>
                {visibleItems.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    layout
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.45, delay: idx < 2 ? idx * 0.06 : 0.04 }}
                    className={`group relative block w-full text-left aspect-[4/3] rounded-[20px] sm:rounded-[26px] overflow-hidden border border-white/15 cursor-pointer shadow-[0_24px_60px_rgba(3,7,28,0.4)] ${item.accentClass}`}
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      /* Crisp editorial typography poster surface for real experience highlights */
                      <div className="absolute inset-0 p-7 sm:p-10 flex flex-col justify-between">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-white/75 font-medium">
                          {item.subtitle}
                        </span>
                        <div className="text-base sm:text-xl lg:text-2xl font-normal text-white/95 leading-snug max-w-md mb-16">
                          {item.description}
                        </div>
                      </div>
                    )}

                    {/* Bottom gradient scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050B2E]/90 via-[#050B2E]/35 to-transparent pointer-events-none"
                    />

                    {/* Top-right signature radial clip-path "Case study ↗" pill */}
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 h-9 pl-3.5 pr-2.5 rounded-full bg-white text-[#070B1E] text-xs font-medium shadow-md [clip-path:circle(0px_at_100%_0)] group-hover:[clip-path:circle(150%_at_100%_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <span>Case study</span>
                      <FiArrowUpRight className="w-4 h-4 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
                    </span>

                    {/* Bottom Caption Bar — exact aboichuk.com fl-name (24/28px) & fl-tag (14px) */}
                    <span className="absolute left-6 right-5 bottom-5 z-10 flex items-end justify-between gap-4">
                      <span className="text-[24px] sm:text-[28px] font-normal tracking-[-0.03em] leading-none text-white">
                        {item.title}
                      </span>

                      <span className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className="px-[14px] py-[8px] rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[14px] font-normal text-white leading-none">
                          {item.badgeTop}
                        </span>
                        <span className="px-[14px] py-[8px] rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[14px] font-normal text-white leading-none">
                          {item.badgeBottom}
                        </span>
                      </span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* FROSTED WHITE BLUR MIST FADE + CENTERED "Show more" BUTTON (exact aboichuk.com 00:13!) */}
            {!expanded && (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[280px] backdrop-blur-lg pointer-events-none"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to top, black 32%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to top, black 32%, transparent 100%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-[260px] flex items-end justify-center pb-8 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #FFFFFF 14%, rgba(255,255,255,0.78) 52%, transparent 100%)",
                  }}
                >
                  <div className="pointer-events-auto">
                    <SpotlightButton
                      variant="light"
                      ariaControls="fl-grid"
                      ariaExpanded={expanded}
                      onClick={() => setExpanded(true)}
                      className="px-7 py-3 text-sm font-medium"
                    >
                      <span>Show more</span>
                    </SpotlightButton>
                  </div>
                </div>
              </>
            )}

            {expanded && (
              <div className="mt-8 flex justify-center">
                <SpotlightButton
                  variant="light"
                  ariaControls="fl-grid"
                  ariaExpanded={expanded}
                  onClick={() => setExpanded(false)}
                  className="px-7 py-3 text-sm font-medium"
                >
                  <span>Show less</span>
                </SpotlightButton>
              </div>
            )}
          </div>
        </div>
      </section>

      <CaseStudyModal
        item={selectedIndex !== null ? allItems[selectedIndex] : null}
        index={selectedIndex ?? 0}
        total={allItems.length}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(nextIdx) => setSelectedIndex(nextIdx)}
      />
    </>
  );
};

export default HomeWorkSection;
