"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiVideo } from "react-icons/fi";
import { profileData } from "@/data/profile";
import { BookCallModal, ProjectBriefModal } from "@/components/ui/ProjectModals";
import { SpotlightButton } from "@/components/ui/SpotlightButton";

interface MosaicCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  bg: string;
  text: string;
  image?: string;
}

const leftOuterCards: MosaicCard[] = [
  { id: "lo-1", title: "Figma", subtitle: "UI/UX & Prototyping", badge: "Tool", bg: "bg-[#0F2BD8]", text: "text-white" },
  { id: "lo-2", title: "SaaS.Connect 2025", subtitle: "Event Branding", badge: "2025", bg: "bg-[#0A144A]", text: "text-white", image: "/images/project/event-branding.svg" },
  { id: "lo-3", title: "Adobe Photoshop", subtitle: "Visual Graphics", badge: "Tool", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "lo-4", title: "HTML5 & CSS3", subtitle: "Responsive Web", badge: "Code", bg: "bg-[#7F9AD1]", text: "text-white" },
  { id: "lo-5", title: "StartNet Ventures", subtitle: "50+ Assets", badge: "Intern", bg: "bg-[#071042]", text: "text-white" },
  { id: "lo-6", title: "Canva", subtitle: "Social Creatives", badge: "Tool", bg: "bg-[#E8ECF6]", text: "text-[#070B1E]" },
];

const leftInnerCards: MosaicCard[] = [
  { id: "li-1", title: "Aakam Shine", subtitle: "20+ UI Screens", badge: "UI/UX", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "li-2", title: "Artza Designs", subtitle: "100+ Designs", badge: "Founder", bg: "bg-[#1B36C4]", text: "text-white" },
  { id: "li-3", title: "SaaS.Connect", subtitle: "Posters & Social", badge: "Branding", bg: "bg-[#0A144A]", text: "text-white", image: "/images/project/event-branding.svg" },
  { id: "li-4", title: "Affinity", subtitle: "Vector Design", badge: "Tool", bg: "bg-[#7F9AD1]", text: "text-white" },
  { id: "li-5", title: "SQL & Firebase", subtitle: "Databases", badge: "Data", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "li-6", title: "NPTEL Python", subtitle: "Oct 2025", badge: "Certified", bg: "bg-[#0F2BD8]", text: "text-white" },
];

const rightInnerCards: MosaicCard[] = [
  { id: "ri-1", title: "NEXT Summit 2026", subtitle: "Website & Design", badge: "2026", bg: "bg-[#0A144A]", text: "text-white", image: "/images/project/event-branding.svg" },
  { id: "ri-2", title: "React.js", subtitle: "Frontend UI", badge: "Code", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "ri-3", title: "Aakam360", subtitle: "30+ Creatives", badge: "Venture", bg: "bg-[#7F9AD1]", text: "text-white" },
  { id: "ri-4", title: "Node.js", subtitle: "Runtime", badge: "Dev", bg: "bg-[#0F2BD8]", text: "text-white" },
  { id: "ri-5", title: "UI/UX Systems", subtitle: "Landing Pages", badge: "Design", bg: "bg-[#E8ECF6]", text: "text-[#070B1E]" },
  { id: "ri-6", title: "GitHub", subtitle: "Version Control", badge: "Platform", bg: "bg-[#071042]", text: "text-white" },
];

const rightOuterCards: MosaicCard[] = [
  { id: "ro-1", title: "Python & Java", subtitle: "Programming", badge: "Core", bg: "bg-[#7F9AD1]", text: "text-white" },
  { id: "ro-2", title: "AI & Data Science", subtitle: "CGPA 7.9 · 2028", badge: "B.Tech", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "ro-3", title: "Brand Identity", subtitle: "Strategy & Visuals", badge: "Creative", bg: "bg-[#1B36C4]", text: "text-white" },
  { id: "ro-4", title: "VS Code", subtitle: "Development", badge: "Tool", bg: "bg-[#0A144A]", text: "text-white" },
  { id: "ro-5", title: "Dashboard UI", subtitle: "Web Layouts", badge: "UI/UX", bg: "bg-white", text: "text-[#070B1E]" },
  { id: "ro-6", title: "Event Promotions", subtitle: "Digital Campaigns", badge: "2025–26", bg: "bg-[#0F2BD8]", text: "text-white", image: "/images/project/event-branding.svg" },
];

const deckCards: MosaicCard[] = [
  leftInnerCards[0],
  rightInnerCards[0],
  leftOuterCards[1],
  leftInnerCards[1],
  rightInnerCards[1],
  rightInnerCards[2],
];

function TileCard({ card }: { card: MosaicCard }) {
  return (
    <div
      className={`relative w-full aspect-[4/3] rounded-[18px] overflow-hidden border border-white/20 shadow-[0_18px_40px_rgba(3,7,28,0.42)] p-3.5 flex flex-col justify-between transition-transform duration-300 hover:scale-[1.06] hover:z-20 pointer-events-auto ${card.bg} ${card.text}`}
    >
      {card.image && (
        <>
          <Image
            src={card.image}
            alt={card.title}
            fill
            sizes="220px"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B2E]/85 via-[#050B2E]/25 to-transparent" />
        </>
      )}
      <div className="relative z-10 flex justify-between items-center">
        <span
          className={`px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider ${
            card.text === "text-white" || card.image
              ? "bg-white/20 text-white backdrop-blur-sm"
              : "bg-[#0F2BD8]/10 text-[#0F2BD8]"
          }`}
        >
          {card.badge}
        </span>
      </div>
      <div className="relative z-10">
        <div
          className={`text-xs xl:text-[13px] font-semibold leading-tight ${
            card.image ? "text-white" : ""
          }`}
        >
          {card.title}
        </div>
        <div
          className={`text-[10px] mt-0.5 ${
            card.image
              ? "text-white/80"
              : card.text === "text-white"
              ? "text-white/75"
              : "text-[#5D6884]"
          }`}
        >
          {card.subtitle}
        </div>
      </div>
    </div>
  );
}

export const NovaHero: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);

  // Brief fanned card-deck intro burst matching aboichuk.com 00:04 -> 00:05
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 880);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll-linked pinned hero choreography
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  // Left & right curved mosaic ribbons glide & part smoothly as you scroll!
  const leftOuterY = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const leftInnerY = useTransform(scrollYProgress, [0, 1], [-90, 180]);
  const rightInnerY = useTransform(scrollYProgress, [0, 1], [0, -230]);
  const rightOuterY = useTransform(scrollYProgress, [0, 1], [-120, 210]);

  const leftArcX = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rightArcX = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-7, -14]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [7, 14]);

  const centerY = useTransform(scrollYProgress, [0, 0.75, 1], [0, -28, -110]);
  const centerScale = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.96, 0.9]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.88, 0]);

  // Subtle interactive cursor-tracking tilt on the ribbon field
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothPx = useSpring(px, { stiffness: 120, damping: 22, mass: 0.4 });
  const smoothPy = useSpring(py, { stiffness: 120, damping: 22, mass: 0.4 });
  const ribbonParallaxXLeft = useTransform(smoothPx, [-1, 1], [-14, 14]);
  const ribbonParallaxXRight = useTransform(smoothPx, [-1, 1], [14, -14]);
  const ribbonParallaxY = useTransform(smoothPy, [-1, 1], [-10, 10]);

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
      {/* PINNED SCROLL WRAPPER (matches aboichuk.com .intro.is-pinned) */}
      <div
        id="hero-section"
        ref={wrapRef}
        className="relative w-full h-[185vh] md:h-[210vh]"
      >
        {/* STICKY VIEWPORT STAGE */}
        <section
          onMouseMove={handlePointerMove}
          className="cobalt-atmosphere sticky top-0 w-full h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden px-5 sm:px-8"
        >
          {/* INTRO FANNED CARD-DECK SHUFFLE BURST (matches video 00:04!) */}
          <AnimatePresence>
            {!introDone && (
              <motion.div
                key="deck-intro"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.45 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-40 flex items-center justify-center bg-white pointer-events-none"
              >
                <div className="relative w-[220px] sm:w-[270px] aspect-[4/3]">
                  {deckCards.map((card, i) => {
                    const angle = (i - 2.5) * 9;
                    const offsetX = (i - 2.5) * 14;
                    const offsetY = Math.abs(i - 2.5) * 4;
                    return (
                      <motion.div
                        key={card.id}
                        initial={{ scale: 0.4, rotate: 0, opacity: 0, y: 30 }}
                        animate={{
                          scale: 1,
                          rotate: angle,
                          x: offsetX,
                          y: offsetY,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.48,
                          delay: i * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                        style={{ zIndex: i }}
                      >
                        <TileCard card={card} />
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Soft Center Arc Glow Circle (frames centered hero text just like video 00:05–00:07!) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] sm:w-[760px] lg:w-[860px] aspect-square rounded-full pointer-events-none z-[1]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(168,194,250,0.24) 40%, rgba(15,43,216,0.12) 68%, transparent 80%)",
            }}
          />

          {/* LEFT CURVED 2-COLUMN MOSAIC RIBBON (desktop md+) */}
          <motion.div
            aria-hidden="true"
            initial={{ x: -160, opacity: 0 }}
            animate={introDone ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: leftArcX, rotate: leftRotate }}
            className="hidden md:flex gap-3.5 absolute -left-[12%] lg:-left-[6%] xl:-left-[2%] top-[-16%] bottom-[-16%] z-[2] origin-center"
          >
            <motion.div
              style={{ y: leftOuterY, x: ribbonParallaxXLeft }}
              className="w-[150px] lg:w-[175px] xl:w-[205px] flex flex-col gap-3.5"
            >
              {leftOuterCards.map((c) => (
                <TileCard key={c.id} card={c} />
              ))}
            </motion.div>
            <motion.div
              style={{ y: leftInnerY, x: ribbonParallaxY }}
              className="w-[150px] lg:w-[175px] xl:w-[205px] flex flex-col gap-3.5 pt-16"
            >
              {leftInnerCards.map((c) => (
                <TileCard key={c.id} card={c} />
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT CURVED 2-COLUMN MOSAIC RIBBON (desktop md+) */}
          <motion.div
            aria-hidden="true"
            initial={{ x: 160, opacity: 0 }}
            animate={introDone ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: rightArcX, rotate: rightRotate }}
            className="hidden md:flex gap-3.5 absolute -right-[12%] lg:-right-[6%] xl:-right-[2%] top-[-16%] bottom-[-16%] z-[2] origin-center"
          >
            <motion.div
              style={{ y: rightInnerY, x: ribbonParallaxY }}
              className="w-[150px] lg:w-[175px] xl:w-[205px] flex flex-col gap-3.5 pt-10"
            >
              {rightInnerCards.map((c) => (
                <TileCard key={c.id} card={c} />
              ))}
            </motion.div>
            <motion.div
              style={{ y: rightOuterY, x: ribbonParallaxXRight }}
              className="w-[150px] lg:w-[175px] xl:w-[205px] flex flex-col gap-3.5"
            >
              {rightOuterCards.map((c) => (
                <TileCard key={c.id} card={c} />
              ))}
            </motion.div>
          </motion.div>

          {/* MOBILE AMBIENT TOP/BOTTOM MINI RIBBONS (< md) */}
          <div
            aria-hidden="true"
            className="md:hidden absolute -bottom-10 inset-x-0 flex justify-center gap-3 opacity-45 pointer-events-none z-[1] px-4"
          >
            <div className="w-[140px] -rotate-6">
              <TileCard card={leftInnerCards[0]} />
            </div>
            <div className="w-[140px] rotate-6 translate-y-3">
              <TileCard card={rightInnerCards[0]} />
            </div>
          </div>

          {/* SOFT CENTER READABILITY SCRIM */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 pointer-events-none z-[3]"
            style={{
              background:
                "radial-gradient(ellipse 36% 58% at 50% 50%, rgba(10, 22, 102, 0.72) 0%, rgba(10, 22, 102, 0.28) 58%, transparent 82%)",
            }}
          />

          {/* CENTERED HERO COPY */}
          <motion.div
            style={{ y: centerY, scale: centerScale, opacity: centerOpacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[660px] mx-auto text-center flex flex-col items-center pb-10"
          >
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.08, rotate: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full overflow-hidden ring-2 ring-white/50 shadow-[0_14px_38px_rgba(3,7,28,0.5)] mb-5 bg-[#0A1344]"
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
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <span className="text-sm sm:text-base font-medium text-white">
                {profileData.name}
              </span>
              <div
                className="relative"
                onMouseEnter={() => setTipOpen(true)}
                onMouseLeave={() => setTipOpen(false)}
              >
                <a
                  href="#works"
                  onClick={scrollToWorks}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-xs font-medium text-white transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-[#3CCD29] shadow-[0_0_10px_#3CCD29] animate-pulse" />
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
                      className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-3 py-1 rounded-lg bg-white text-[#070B1E] text-[11px] font-medium whitespace-nowrap shadow-lg pointer-events-none"
                    >
                      See my work ↓
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-[38px] sm:text-[54px] lg:text-[64px] font-medium text-white leading-[1.06] tracking-[-0.035em] mb-9 drop-shadow-[0_4px_24px_rgba(3,7,28,0.35)]">
              Graphic Designer &amp; <br className="hidden sm:block" />
              Front-end Developer
            </h1>

            {/* Spotlight Interactive CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mb-7">
              <SpotlightButton
                variant="dark"
                onClick={() => setBookOpen(true)}
                className="px-6 py-3.5 text-sm font-medium"
              >
                <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center shadow-[0_0_12px_rgba(255,214,64,0.45)]">
                  <FiVideo className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>Book a call</span>
              </SpotlightButton>

              <SpotlightButton
                variant="light"
                onClick={() => setBriefOpen(true)}
                className="px-6 py-3.5 text-sm font-medium"
              >
                <span>Start a project</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </SpotlightButton>
            </div>

            {/* Subtle Caption */}
            <p className="text-xs sm:text-sm text-[#DCE4F5]/90 tracking-wide">
              AI &amp; Data Science Graduate (2028) · 20+ Months Experience
            </p>
          </motion.div>

          {/* Subtle Scroll Cue at bottom of stage */}
          <motion.div
            style={{ opacity: centerOpacity }}
            className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60 absolute bottom-24 left-1/2 -translate-x-1/2 pointer-events-none z-10"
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

      {/* Working Interactive Modals */}
      <BookCallModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <ProjectBriefModal isOpen={briefOpen} onClose={() => setBriefOpen(false)} />
    </>
  );
};

export default NovaHero;
