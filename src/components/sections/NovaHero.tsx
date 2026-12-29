"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiVideo } from "react-icons/fi";
import { profileData } from "@/data/profile";
import { BookCallModal, ProjectBriefModal } from "@/components/ui/ProjectModals";

const leftRibbonCards = [
  {
    title: "SaaS.Connect 2025",
    subtitle: "Event Branding",
    stat: "2025",
    tone: "white",
    image: "/images/project/event-branding.svg",
  },
  {
    title: "Aakam Shine",
    subtitle: "UI/UX & Branding",
    stat: "20+ UI Screens",
    tone: "periwinkle",
  },
  {
    title: "StartNet Ventures",
    subtitle: "Graphic Designer",
    stat: "50+ Assets",
    tone: "navy",
  },
  {
    title: "Figma · Canva",
    subtitle: "Adobe Photoshop · Affinity",
    stat: "Design Tools",
    tone: "white",
  },
];

const rightRibbonCards = [
  {
    title: "The NEXT Startup Summit",
    subtitle: "Website & Creative Design",
    stat: "2026",
    tone: "periwinkle",
    image: "/images/project/event-branding.svg",
  },
  {
    title: "Artza Designs",
    subtitle: "Founder & Strategist",
    stat: "100+ Designs",
    tone: "white",
  },
  {
    title: "Aakam360 Venture Studio",
    subtitle: "Branding Intern",
    stat: "30+ Creatives",
    tone: "navy",
  },
  {
    title: "React.js · Node.js",
    subtitle: "Java · Python · SQL",
    stat: "Development",
    tone: "white",
  },
];

function RibbonCard({
  item,
}: {
  item: { title: string; subtitle: string; stat: string; tone: string; image?: string };
}) {
  const toneClass =
    item.tone === "white"
      ? "bg-white text-[#070B1E] border-white"
      : item.tone === "periwinkle"
      ? "bg-[#7F9AD1]/85 text-white border-white/30 backdrop-blur-md"
      : "bg-[#09154F]/90 text-white border-white/15 backdrop-blur-md";

  return (
    <div
      className={`relative w-[220px] xl:w-[260px] aspect-[4/3] rounded-[22px] overflow-hidden border shadow-[0_24px_60px_rgba(3,7,28,0.45)] p-4 flex flex-col justify-between select-none ${toneClass}`}
    >
      {item.image && (
        <>
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="260px"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B2E]/70 via-transparent to-transparent" />
        </>
      )}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
            item.tone === "white"
              ? "bg-[#E8ECF6] text-[#0F2BD8]"
              : "bg-white/20 text-white"
          }`}
        >
          {item.stat}
        </span>
      </div>
      <div className="relative z-10">
        <div
          className={`text-sm font-semibold leading-tight ${
            item.image ? "text-white" : ""
          }`}
        >
          {item.title}
        </div>
        <div
          className={`text-[11px] mt-0.5 ${
            item.image
              ? "text-white/80"
              : item.tone === "white"
              ? "text-[#5D6884]"
              : "text-white/80"
          }`}
        >
          {item.subtitle}
        </div>
      </div>
    </div>
  );
}

export const NovaHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [bookOpen, setBookOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Tilted ribbon scroll-linked parallax drift (matches aboichuk.com pinned stage motion)
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-80, 90]);
  const copyScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.94]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const scrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("works");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="hero-section"
        ref={sectionRef}
        className="cobalt-atmosphere relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden px-5 sm:px-8 pt-16 pb-28"
      >
        {/* Subtle atmospheric center halo behind hero copy */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 52% 48% at 50% 46%, rgba(168, 194, 250, 0.4) 0%, rgba(30, 58, 212, 0.18) 55%, transparent 78%)",
          }}
        />

        {/* LEFT TILTED FLOATING CARD RIBBON (desktop lg+) */}
        <motion.div
          aria-hidden="true"
          style={{ y: leftY }}
          className="hidden lg:flex flex-col gap-5 absolute -left-[6%] xl:-left-[2%] top-[-12%] rotate-[-11deg] pointer-events-none z-0 opacity-95"
        >
          {leftRibbonCards.map((item) => (
            <RibbonCard key={item.title} item={item} />
          ))}
        </motion.div>

        {/* RIGHT TILTED FLOATING CARD RIBBON (desktop lg+) */}
        <motion.div
          aria-hidden="true"
          style={{ y: rightY }}
          className="hidden lg:flex flex-col gap-5 absolute -right-[6%] xl:-right-[2%] top-[-6%] rotate-[11deg] pointer-events-none z-0 opacity-95"
        >
          {rightRibbonCards.map((item) => (
            <RibbonCard key={item.title} item={item} />
          ))}
        </motion.div>

        {/* Soft edge vignette so ribbons melt seamlessly into center copy */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 42% 60% at 50% 48%, rgba(8, 18, 82, 0.55) 0%, rgba(8, 18, 82, 0.25) 55%, transparent 82%)",
          }}
        />

        {/* CENTERED HERO COPY STACK (exact aboichuk.com structure) */}
        <motion.div
          style={{ scale: copyScale, opacity: copyOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-[660px] mx-auto text-center flex flex-col items-center"
        >
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.06 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-white/40 shadow-[0_12px_36px_rgba(3,7,28,0.45)] mb-5 bg-[#0A1344]"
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

          {/* Name + Live "Available for work" pill with tooltip */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
            <span className="text-sm sm:text-base font-medium text-white">
              {profileData.name}
            </span>
            <a
              href="#works"
              onClick={scrollToWorks}
              title="See my work"
              className="group relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/20 backdrop-blur-md border border-white/25 text-xs font-medium text-white transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-[#3CCD29] shadow-[0_0_10px_#3CCD29] animate-pulse" />
              <span>Available for work</span>
            </a>
          </div>

          {/* Main Display Headline */}
          <h1 className="text-[40px] sm:text-[56px] lg:text-[66px] font-medium text-white leading-[1.06] tracking-[-0.035em] mb-9 drop-shadow-[0_4px_24px_rgba(3,7,28,0.3)]">
            Graphic Designer &amp; <br className="hidden sm:block" />
            Front-end Developer
          </h1>

          {/* Signature 2-Button CTA Row matching aboichuk.com */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mb-7">
            <button
              type="button"
              onClick={() => setBookOpen(true)}
              className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#06091A] hover:bg-[#0D1438] text-white text-sm font-medium border border-white/25 shadow-[0_14px_34px_rgba(3,7,28,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden transition-all active:scale-95 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity"
                style={{
                  background:
                    "linear-gradient(125deg, transparent 25%, rgba(255,255,255,0.22) 48%, transparent 68%)",
                }}
              />
              <span className="relative z-10 w-5 h-5 rounded-md bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center shadow-[0_0_10px_rgba(255,214,64,0.45)]">
                <FiVideo className="w-3 h-3 stroke-[2.5]" />
              </span>
              <span className="relative z-10">Book a call</span>
            </button>

            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#DCE4F5] text-[#070B1E] text-sm font-medium shadow-[0_14px_34px_rgba(3,7,28,0.28)] transition-all active:scale-95 cursor-pointer"
            >
              <span>Start a project</span>
              <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Caption from Doc */}
          <p className="text-xs sm:text-sm text-[#DCE4F5]/90 tracking-wide">
            AI &amp; Data Science Graduate (2028) · 20+ Months Hands-on Experience
          </p>
        </motion.div>
      </section>

      {/* Working Interactive Modals */}
      <BookCallModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <ProjectBriefModal isOpen={briefOpen} onClose={() => setBriefOpen(false)} />
    </>
  );
};

export default NovaHero;
