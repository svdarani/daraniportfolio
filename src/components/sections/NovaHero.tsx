"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";
import { socialsData } from "@/data/socials";

export const NovaHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.3 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(xNorm * 24);
      mouseY.set(yNorm * 24);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const githubUrl = socialsData.links.find((l) => l.platform === "GitHub")?.url;
  const linkedinUrl = socialsData.links.find((l) => l.platform === "LinkedIn")?.url;

  return (
    <section
      id="hero-section"
      className="cobalt-atmosphere relative w-full min-h-screen lg:h-screen lg:max-h-[920px] flex items-center justify-center p-3 sm:p-5 lg:p-6 overflow-hidden"
    >
      {/* Subtle Ambient Mist Glow */}
      <div
        className="absolute inset-0 pointer-events-none select-none opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 65% 40% at 25% 15%, rgba(164, 189, 242, 0.55) 0%, transparent 70%)",
        }}
      />

      {/* ========================================================================= */}
      {/* DESKTOP HERO BILLBOARD (lg breakpoint and up)                             */}
      {/* Cobalt / Midnight Navy / Periwinkle / Crisp White Theme                   */}
      {/* ========================================================================= */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, scale: 0.98, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block relative w-full max-w-[1360px] aspect-[989/554] rounded-[44px] xl:rounded-[50px] border-[2px] border-white/30 shadow-[0_32px_90px_rgba(5,11,46,0.55),0_0_80px_rgba(31,63,232,0.28)] overflow-hidden bg-[#060E3A] select-none"
      >
        {/* Layer 1: Deep Midnight Navy -> Royal Cobalt -> Periwinkle Left Atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 75% 75% at 38% 58%, rgba(46, 84, 245, 0.95) 0%, rgba(16, 38, 178, 0.92) 38%, rgba(8, 17, 78, 0.98) 72%, #050b2e 100%)",
          }}
        />

        {/* Layer 2: Upper Mist Blue Atmospheric Wash */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 42% at 22% 0%, rgba(165, 190, 240, 0.55) 0%, rgba(45, 76, 224, 0.25) 50%, transparent 80%)",
          }}
        />

        {/* Layer 3: Soft Diagonal Periwinkle Light Beam */}
        <div
          className="absolute left-[-6%] bottom-[-18%] w-[52%] h-[115%] rotate-[-28deg] origin-bottom-left pointer-events-none blur-3xl opacity-55"
          style={{
            background:
              "linear-gradient(to top, transparent 0%, rgba(127, 154, 209, 0.32) 45%, rgba(190, 210, 250, 0.55) 80%, transparent 100%)",
          }}
        />

        {/* Layer 4: Subtle Thin Circular Arcs (Low opacity) */}
        <div className="absolute -top-[28%] -left-[12%] w-[46%] aspect-square rounded-full border border-white/[0.12] pointer-events-none" />
        <div className="absolute -top-[18%] -left-[6%] w-[34%] aspect-square rounded-full border border-[#B8C8EB]/[0.14] pointer-events-none" />

        {/* Layer 5: Dynamic Interactive Cobalt Pointer Glow */}
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
          }}
          className="absolute inset-0 pointer-events-none select-none mix-blend-screen opacity-35 bg-[radial-gradient(circle_at_36%_50%,rgba(140,175,255,0.75)_0%,transparent_55%)]"
        />

        {/* Layer 6: Right Crisp White Rounded Panel (~46% width) */}
        <div className="absolute top-0 bottom-0 right-0 w-[46%] bg-white rounded-l-[42px] xl:rounded-l-[48px] shadow-[-20px_0_60px_rgba(5,11,46,0.35)] z-10" />

        {/* Layer 7: Portrait Backlight Halo */}
        <div
          className="absolute left-[26%] bottom-[6%] w-[32%] aspect-square rounded-full pointer-events-none blur-3xl opacity-75 z-10"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 194, 250, 0.85) 0%, rgba(40, 69, 236, 0.55) 45%, transparent 78%)",
          }}
        />

        {/* Layer 8: Monochrome Portrait overlapping Cobalt & White split */}
        <div className="absolute bottom-0 left-[24%] w-[37%] h-[91%] z-20 pointer-events-none select-none flex items-end justify-center">
          <Image
            src="/images/darani-cinematic.png"
            alt="Portrait of Darani Viswanathan"
            fill
            priority
            className="object-contain object-bottom grayscale contrast-[1.08] brightness-[1.02] drop-shadow-[-6px_0_24px_rgba(127,154,209,0.6)] drop-shadow-[0_18px_40px_rgba(5,11,46,0.55)]"
            sizes="(max-width: 1400px) 40vw, 520px"
          />
        </div>

        {/* 1. TOP-LEFT IDENTITY PILL */}
        <div className="absolute top-[6.8%] left-[4.8%] z-30 flex items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-[11px] xl:text-xs font-medium tracking-wide select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8C8EB] animate-pulse" />
            <span>Darani Viswanathan — Graphic Designer &amp; Front-end Developer</span>
          </div>
        </div>

        {/* 2. LEFT HEADLINE */}
        <div className="absolute top-[30%] left-[5.2%] z-30 max-w-[32%]">
          <h1 className="text-[40px] xl:text-[50px] 2xl:text-[58px] font-semibold text-white leading-[1.04] tracking-[-0.03em] drop-shadow-[0_4px_20px_rgba(5,11,46,0.35)] select-none">
            Graphic<br />
            Designer &amp;<br />
            Developer
          </h1>
        </div>

        {/* 3. LEFT CTA BUTTONS */}
        <div className="absolute top-[59%] left-[5.2%] z-30 flex items-center gap-3">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-5 xl:px-6 py-2.5 xl:py-3 rounded-full bg-white text-[#070B1E] font-medium text-xs xl:text-sm shadow-[0_10px_28px_rgba(5,11,46,0.28)] hover:bg-[#EBF0FA] hover:scale-105 active:scale-95 transition-all select-none"
          >
            <span>Explore My Work</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 xl:py-3 rounded-full border border-white/50 hover:border-white bg-white/[0.06] hover:bg-white/15 text-white font-medium text-xs xl:text-sm transition-all select-none"
          >
            <span>View Resume</span>
          </Link>
        </div>

        {/* 4. BOTTOM-LEFT STATS CARDS */}
        <div className="absolute top-[81.5%] left-[4.8%] z-30 flex items-center gap-3 select-none">
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="bg-white rounded-2xl px-4 py-2.5 xl:py-3 shadow-[0_14px_34px_rgba(5,11,46,0.32)] border border-white min-w-[112px] xl:min-w-[126px]"
          >
            <div className="text-xl xl:text-2xl font-bold text-[#0F2BD8] leading-none mb-1">
              20+ Mo
            </div>
            <div className="text-[11px] xl:text-xs font-medium text-[#525D78] leading-tight">
              Experience
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="bg-[#7F9AD1]/85 backdrop-blur-md rounded-2xl px-4 py-2.5 xl:py-3 shadow-[0_14px_34px_rgba(5,11,46,0.28)] border border-white/30 min-w-[118px] xl:min-w-[132px]"
          >
            <div className="text-xl xl:text-2xl font-bold text-white leading-none mb-1">
              20+
            </div>
            <div className="text-[11px] xl:text-xs font-medium text-white/90 leading-tight">
              UI Screens
            </div>
          </motion.div>
        </div>

        {/* 5. FLOATING SOCIAL DOCK ON PORTRAIT'S TORSO */}
        <div className="absolute top-[86.2%] left-[41.5%] -translate-x-1/2 z-30 flex items-center gap-2 bg-[#07103F]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 shadow-[0_12px_28px_rgba(5,11,46,0.45)] pointer-events-auto">
          {githubUrl && (
            <motion.a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -1 }}
              whileTap={{ scale: 0.92 }}
              className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#070B1E] transition-all"
              aria-label="GitHub profile"
            >
              <FiGithub className="w-3 h-3" />
            </motion.a>
          )}
          {linkedinUrl && (
            <motion.a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -1 }}
              whileTap={{ scale: 0.92 }}
              className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#070B1E] transition-all"
              aria-label="LinkedIn profile"
            >
              <FiLinkedin className="w-3 h-3" />
            </motion.a>
          )}
          <motion.a
            href={`mailto:${socialsData.email}`}
            whileHover={{ scale: 1.15, y: -1 }}
            whileTap={{ scale: 0.92 }}
            className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#070B1E] transition-all"
            aria-label="Send email"
          >
            <FiMail className="w-3 h-3" />
          </motion.a>
        </div>

        {/* 6. RIGHT PANEL EDITORIAL CONTENT COLUMN */}
        <div className="absolute top-[6.8%] bottom-[6.8%] left-[60%] right-[5%] z-30 flex flex-col justify-between overflow-hidden">
          {/* Top Navigation Links */}
          <nav className="flex items-center justify-between sm:justify-start gap-4 xl:gap-7 pb-2 text-xs xl:text-sm select-none">
            <Link
              href="/about"
              className="font-semibold text-[#070B1E] hover:text-[#0F2BD8] transition-colors"
            >
              About
            </Link>
            <Link
              href="/skills"
              className="font-medium text-[#5A6580] hover:text-[#070B1E] transition-colors"
            >
              Skills
            </Link>
            <Link
              href="/experience"
              className="font-medium text-[#5A6580] hover:text-[#070B1E] transition-colors"
            >
              Experience
            </Link>
            <Link
              href="/projects"
              className="font-medium text-[#5A6580] hover:text-[#070B1E] transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className="font-medium text-[#5A6580] hover:text-[#070B1E] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Overview Paragraph */}
          <div className="my-auto py-2">
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8ECF6] text-[9px] xl:text-[10px] font-medium tracking-[0.14em] text-[#0F2BD8] uppercase select-none w-fit mb-2.5">
              OVERVIEW
            </div>
            <h2 className="text-base xl:text-[20px] 2xl:text-[22px] font-semibold text-[#070B1E] leading-[1.3] tracking-[-0.02em] mb-2">
              Third-year B.Tech student in{" "}
              <span className="text-[#0F2BD8]">Artificial Intelligence &amp; Data Science</span>{" "}
              with <span className="text-[#0F2BD8]">20+ months</span> of hands-on experience across{" "}
              <span className="text-[#0F2BD8]">graphic design</span>,{" "}
              <span className="text-[#0F2BD8]">UI/UX design</span>, web development, and branding.
            </h2>
            <p className="text-[10px] xl:text-[11px] text-[#6A7590] tracking-wide">
              Graphic Designer | Front-end Developer | AI &amp; Data Science (2028)
            </p>
          </div>

          {/* Profile Information Card */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="p-3.5 xl:p-4 rounded-[22px] bg-[#EEF1F8] border border-[#D7DFEF] shadow-xs select-none"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="relative w-9 h-9 xl:w-10 xl:h-10 rounded-full overflow-hidden ring-2 ring-[#0F2BD8] p-[1px] flex-shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#050B2E] relative">
                  <Image
                    src="/images/darani-avatar.png"
                    alt="Darani Avatar"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs xl:text-sm font-semibold text-[#070B1E] truncate">
                  Darani Viswanathan
                </div>
                <p className="text-[10px] xl:text-[11px] text-[#5D6884] truncate">
                  Design Strategist &amp; Founder, Artza Designs
                </p>
              </div>
            </div>

            <p className="text-xs xl:text-[13px] font-medium text-[#151E3F] leading-snug mb-2">
              B.Tech., Artificial Intelligence and Data Science · CGPA: 7.9 (2024 – 2028)
            </p>

            <div className="pt-2 border-t border-[#D7DFEF] flex flex-col gap-1 text-[10px] xl:text-[11px] text-[#4C5775]">
              <div className="flex items-center gap-1.5">
                <FiCheckCircle className="w-3 h-3 text-[#0F2BD8] flex-shrink-0" />
                <span>20+ Months Hands-on Experience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiCheckCircle className="w-3 h-3 text-[#0F2BD8] flex-shrink-0" />
                <span>Design Strategist &amp; Founder, Artza Designs</span>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-[#D7DFEF]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-between w-full px-4 py-2 rounded-full bg-[#070B1E] hover:bg-[#0F2BD8] text-white text-xs font-medium transition-colors"
              >
                <span>Let&apos;s Connect</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET HERO VIEWPORT (< lg breakpoint)                           */}
      {/* ========================================================================= */}
      <div className="lg:hidden w-full max-w-[640px] rounded-[34px] border border-white/30 shadow-[0_24px_70px_rgba(5,11,46,0.5)] overflow-hidden bg-[#060E3A] flex flex-col my-4">
        {/* Top Half: Cobalt Blue & Portrait */}
        <div className="relative w-full h-[380px] sm:h-[440px] overflow-hidden p-5 flex flex-col justify-between">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 100% 100% at 50% 35%, #2845EC 0%, #0F2BD8 38%, #071042 78%, #050B2E 100%)",
            }}
          />

          <div
            className="absolute left-1/2 bottom-[8%] -translate-x-1/2 w-[320px] h-[320px] rounded-full pointer-events-none blur-3xl opacity-70"
            style={{
              background:
                "radial-gradient(circle, rgba(168, 194, 250, 0.85) 0%, rgba(40, 69, 236, 0.5) 45%, transparent 80%)",
            }}
          />

          <div className="relative z-20 flex items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-[10px] tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8C8EB] animate-pulse" />
              <span>Darani Viswanathan</span>
            </div>
          </div>

          <div className="relative w-[280px] sm:w-[320px] h-[300px] sm:h-[350px] mx-auto z-10 flex items-end justify-center">
            <Image
              src="/images/darani-cinematic.png"
              alt="Portrait of Darani Viswanathan"
              fill
              priority
              className="object-contain object-bottom grayscale contrast-[1.08] drop-shadow-[-4px_0_18px_rgba(127,154,209,0.55)] drop-shadow-[0_15px_30px_rgba(5,11,46,0.5)]"
              sizes="320px"
            />

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-[#07103F]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 shadow-xl">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white"
                  aria-label="GitHub"
                >
                  <FiGithub className="w-3 h-3" />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin className="w-3 h-3" />
                </a>
              )}
              <a
                href={`mailto:${socialsData.email}`}
                className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white"
                aria-label="Email"
              >
                <FiMail className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Headline, Buttons & Stats */}
        <div className="p-5 bg-gradient-to-b from-[#071042] to-[#050B2E] text-white flex flex-col gap-4">
          <h1 className="text-3xl font-semibold text-white leading-[1.06] tracking-tight">
            Graphic<br />
            Designer &amp;<br />
            Developer
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B1E] font-medium text-xs shadow-md"
            >
              <span>Explore My Work</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/50 text-white font-medium text-xs"
            >
              <span>View Resume</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="bg-white rounded-2xl p-3 min-w-[104px] text-[#070B1E] shadow-sm">
              <div className="text-xl font-bold text-[#0F2BD8] leading-none mb-0.5">
                20+ Mo
              </div>
              <div className="text-[11px] font-medium text-[#525D78]">
                Experience
              </div>
            </div>

            <div className="bg-[#7F9AD1]/80 rounded-2xl p-3 min-w-[108px] text-white shadow-sm border border-white/25">
              <div className="text-xl font-bold text-white leading-none mb-0.5">
                20+
              </div>
              <div className="text-[11px] font-medium text-white/90">
                UI Screens
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Half: Crisp White Editorial Section */}
        <div className="p-5 sm:p-6 bg-white text-[#070B1E] flex flex-col gap-4">
          <nav className="flex items-center justify-between pb-2 border-b border-[#E3E8F4] text-xs font-medium">
            <Link href="/about" className="font-semibold text-[#070B1E]">
              About
            </Link>
            <Link href="/skills" className="text-[#5A6580]">
              Skills
            </Link>
            <Link href="/experience" className="text-[#5A6580]">
              Experience
            </Link>
            <Link href="/projects" className="text-[#5A6580]">
              Projects
            </Link>
            <Link href="/contact" className="text-[#5A6580]">
              Contact
            </Link>
          </nav>

          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E8ECF6] text-[9px] font-medium tracking-[0.14em] text-[#0F2BD8] uppercase mb-2">
              OVERVIEW
            </div>
            <h2 className="text-base sm:text-lg font-semibold text-[#070B1E] leading-snug mb-2">
              Third-year B.Tech student in{" "}
              <span className="text-[#0F2BD8]">Artificial Intelligence &amp; Data Science</span>{" "}
              with <span className="text-[#0F2BD8]">20+ months</span> of hands-on experience across{" "}
              <span className="text-[#0F2BD8]">graphic design</span>,{" "}
              <span className="text-[#0F2BD8]">UI/UX design</span>, web development, and branding.
            </h2>
            <p className="text-[10px] text-[#6A7590] tracking-wide">
              Graphic Designer | Front-end Developer | AI &amp; Data Science (2028)
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#EEF1F8] border border-[#D7DFEF]">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#0F2BD8] p-[1px] flex-shrink-0">
                <Image
                  src="/images/darani-avatar.png"
                  alt="Darani Avatar"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#070B1E]">
                  Darani Viswanathan
                </div>
                <p className="text-[10px] text-[#5D6884]">
                  Design Strategist &amp; Founder, Artza Designs
                </p>
              </div>
            </div>

            <p className="text-xs font-medium text-[#151E3F] mb-2">
              B.Tech., Artificial Intelligence and Data Science · CGPA: 7.9 (2024 – 2028)
            </p>

            <div className="pt-2 border-t border-[#D7DFEF] flex flex-col gap-1 text-[10px] text-[#4C5775]">
              <div className="flex items-center gap-1.5">
                <FiCheckCircle className="w-3 h-3 text-[#0F2BD8]" />
                <span>20+ Months Hands-on Experience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiCheckCircle className="w-3 h-3 text-[#0F2BD8]" />
                <span>Design Strategist &amp; Founder, Artza Designs</span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-[#D7DFEF]">
              <Link
                href="/contact"
                className="inline-flex items-center justify-between w-full px-4 py-2 rounded-full bg-[#070B1E] text-white text-xs font-medium"
              >
                <span>Let&apos;s Connect</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default NovaHero;
