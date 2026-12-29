"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiLayers } from "react-icons/fi";
import { profileData } from "@/data/profile";
import { ProjectBriefModal } from "@/components/ui/ProjectModals";
import { SpotlightButton } from "@/components/ui/SpotlightButton";

export const NovaHero: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [tipOpen, setTipOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);

  // Scroll-linked pinned hero choreography
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });

  // Split left & right halves of the user's hero-ribbons.png so they glide & part dynamically on scroll
  const leftX = useTransform(scrollYProgress, [0, 0.85], [0, -110]);
  const leftY = useTransform(scrollYProgress, [0, 0.85], [0, -70]);
  const rightX = useTransform(scrollYProgress, [0, 0.85], [0, 110]);
  const rightY = useTransform(scrollYProgress, [0, 0.85], [0, -50]);
  const ribbonScale = useTransform(scrollYProgress, [0, 0.9], [1.02, 1.09]);
  const ribbonOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.85, 0.25]);

  const centerY = useTransform(scrollYProgress, [0, 0.75, 1], [0, -24, -85]);
  const centerScale = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.97, 0.92]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.55, 0.9], [1, 0.92, 0.2]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // Subtle interactive cursor-tracking parallax on the ribbon walls
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothPx = useSpring(px, { stiffness: 120, damping: 22, mass: 0.4 });
  const smoothPy = useSpring(py, { stiffness: 120, damping: 22, mass: 0.4 });
  const cursorLeftX = useTransform(smoothPx, [-1, 1], [-16, 16]);
  const cursorRightX = useTransform(smoothPx, [-1, 1], [16, -16]);
  const cursorY = useTransform(smoothPy, [-1, 1], [-12, 12]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    px.set(x);
    py.set(y);
  };

  const scrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("works");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* COMPACT SCROLL WRAPPER (ribbons glide out cleanly into statement below) */}
      <div
        id="hero-section"
        ref={wrapRef}
        className="relative w-full h-[108vh] md:h-[115vh] bg-white"
      >
        {/* STICKY VIEWPORT STAGE */}
        <section
          onMouseMove={handlePointerMove}
          className="bg-white sticky top-0 w-full h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden px-5 sm:px-8"
        >
          {/* LEFT HALF of user's hero-ribbons.png (interactive scroll + cursor parallax) */}
          <motion.div
            aria-hidden="true"
            initial={{ x: -60, opacity: 0, scale: 1.08 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: leftX,
              y: leftY,
              scale: ribbonScale,
              opacity: ribbonOpacity,
              clipPath: "inset(0 50% 0 0)",
            }}
            className="absolute inset-0 pointer-events-none select-none z-0"
          >
            <motion.div
              style={{ x: cursorLeftX, y: cursorY }}
              className="relative w-full h-full"
            >
              <Image
                src="/images/hero-ribbons.png"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT HALF of user's hero-ribbons.png (interactive scroll + cursor parallax) */}
          <motion.div
            aria-hidden="true"
            initial={{ x: 60, opacity: 0, scale: 1.08 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: rightX,
              y: rightY,
              scale: ribbonScale,
              opacity: ribbonOpacity,
              clipPath: "inset(0 0 0 50%)",
            }}
            className="absolute inset-0 pointer-events-none select-none z-0"
          >
            <motion.div
              style={{ x: cursorRightX, y: cursorY }}
              className="relative w-full h-full"
            >
              <Image
                src="/images/hero-ribbons.png"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>

          {/* Subtle bottom white blend so hero ribbons dissolve cleanly into white page */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[28%] pointer-events-none z-[1]"
            style={{
              background:
                "linear-gradient(to top, #FFFFFF 12%, rgba(255,255,255,0.6) 55%, transparent 100%)",
            }}
          />

          {/* Soft center white halo for crisp readability */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[700px] lg:w-[820px] aspect-square rounded-full pointer-events-none z-[2]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 55%, transparent 82%)",
            }}
          />

          {/* MOBILE-ONLY Top "Available for work" pill (desktop keeps inline beside name) */}
          <div className="sm:hidden absolute top-6 left-1/2 -translate-x-1/2 z-20">
            <a
              href="#works"
              onClick={scrollToWorks}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F4F7]/95 backdrop-blur-sm border border-[#E1E2E3] shadow-[0_4px_14px_rgba(20,22,40,0.06)] text-[14px] leading-none font-normal text-[#141628] whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-[#3CCD29] shadow-[0_0_8px_#3CCD29] animate-pulse" />
              <span>Available for work</span>
            </a>
          </div>

          {/* CENTERED HERO COPY */}
          <motion.div
            style={{ y: centerY, scale: centerScale, opacity: centerOpacity }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[660px] mx-auto text-center flex flex-col items-center pb-10"
          >
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.08, rotate: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full overflow-hidden ring-2 ring-[#E1E2E3] shadow-[0_12px_32px_rgba(20,22,40,0.14)] mb-5 bg-[#F3F4F7]"
            >
              <Image
                src="/images/darani-avatar.png"
                alt="Darani Viswanathan"
                fill
                priority
                sizes="80px"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Name + Live "Available for work" pill with animated hover tooltip */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
              <span className="text-[16px] sm:text-[17px] leading-[1.6] tracking-[0.003em] font-normal text-[#141628]">
                {profileData.name}
              </span>
              <div
                className="relative hidden sm:block"
                onMouseEnter={() => setTipOpen(true)}
                onMouseLeave={() => setTipOpen(false)}
              >
                <a
                  href="#works"
                  onClick={scrollToWorks}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3F4F7] hover:bg-[#E7E9EF] border border-[#E1E2E3] text-[14px] leading-none font-normal text-[#141628] transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-[#3CCD29] shadow-[0_0_8px_#3CCD29] animate-pulse" />
                  <span>Available for work</span>
                </a>
                <AnimatePresence>
                  {tipOpen && (
                    <motion.span
                      role="tooltip"
                      initial={{ opacity: 0, x: -6, scale: 0.94 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -4, scale: 0.94 }}
                      transition={{ duration: 0.16 }}
                      className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-3 py-1 rounded-lg bg-[#141628] text-white text-[12px] leading-[1.2] font-normal whitespace-nowrap shadow-lg pointer-events-none"
                    >
                      See my work ↓
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Main Headline — exact aboichuk.com --text-h1 */}
            <h1 className="text-[clamp(32px,3.4vw+18px,64px)] font-normal text-[#141628] leading-[1.05] tracking-[-0.02em] mb-7">
              Graphic Designer &amp; <br className="hidden sm:block" />
              Front-end Developer
            </h1>

            {/* Spotlight Interactive CTA Buttons — exact aboichuk.com --text-label (15px) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mb-4">
              <SpotlightButton
                variant="dark"
                onClick={() => {
                  const el = document.getElementById("works");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 h-12 text-[15px] leading-[1.25] tracking-[-0.006em] font-medium"
              >
                <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center shadow-[0_0_12px_rgba(255,214,64,0.45)]">
                  <FiLayers className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>View My Creatives</span>
              </SpotlightButton>

              <SpotlightButton
                variant="light"
                onClick={() => setBriefOpen(true)}
                className="px-6 h-12 text-[15px] leading-[1.25] tracking-[-0.006em] font-medium"
              >
                <span>Start a project</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </SpotlightButton>
            </div>

            {/* Caption — exact aboichuk.com --text-micro (12px) */}
            <p className="text-[12px] sm:text-[13px] leading-[1.2] tracking-[0.02em] font-normal text-[#4C4D61]">
              AI &amp; Data Science Graduate (2028) · 20+ Months Experience
            </p>
          </motion.div>

          {/* Subtle Scroll Cue */}
          <motion.div
            style={{ opacity: cueOpacity }}
            className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#6B6967] absolute bottom-24 left-1/2 -translate-x-1/2 pointer-events-none z-10"
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              Scroll to explore ↓
            </motion.span>
          </motion.div>
        </section>
      </div>

      {/* Working Interactive Modal */}
      <ProjectBriefModal isOpen={briefOpen} onClose={() => setBriefOpen(false)} />
    </>
  );
};

export default NovaHero;
