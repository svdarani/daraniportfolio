"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiVideo, FiX } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { BookCallModal, ProjectBriefModal } from "@/components/ui/ProjectModals";
import { socialsData } from "@/data/socials";

export interface NavItem {
  label: string;
  href: string;
  targetId?: string;
  dividerBefore?: boolean;
}

export const navItems: NavItem[] = [
  { label: "About", href: "/about", targetId: "about" },
  { label: "Skills", href: "/skills", targetId: "skills" },
  { label: "Experience", href: "/experience", targetId: "experience" },
  { label: "Projects", href: "/projects", targetId: "works" },
  { label: "Resume", href: "/resume", dividerBefore: true },
];

export const GlassHeader: React.FC = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("About");
  const [bookOpen, setBookOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkedinUrl =
    socialsData.links.find((l) => l.platform === "LinkedIn")?.url ??
    "https://in.linkedin.com/in/darani-viswanathan";
  const githubUrl =
    socialsData.links.find((l) => l.platform === "GitHub")?.url ??
    "https://github.com/svdarani";
  const whatsappUrl = `https://wa.me/${socialsData.phone.replace(/\D/g, "")}`;

  const mobileSocials = [
    { label: "Behance", href: "#works", src: "/images/social/behance.png", external: false },
    { label: "GitHub", href: githubUrl, github: true, external: true },
    { label: "Pinterest", href: "#works", src: "/images/social/pinterest.jpg", external: false },
    { label: "Mail", href: `mailto:${socialsData.email}`, src: "/images/social/mail.webp", external: false },
    { label: "LinkedIn", href: linkedinUrl, src: "/images/social/linkedin.jpg", external: true },
    { label: "Instagram", href: "#contact", src: "/images/social/instagram.jpg", external: false },
    { label: "WhatsApp", href: whatsappUrl, src: "/images/social/whatsapp.jpg", external: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (pathname === "/") {
        const sections = [
          { id: "skills", label: "Skills" },
          { id: "works", label: "Projects" },
          { id: "experience", label: "Experience" },
          { id: "about", label: "About" },
        ];

        let found = false;
        for (const sec of sections) {
          const el = document.getElementById(sec.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 340) {
              setActiveSection(sec.label);
              found = true;
              break;
            }
          }
        }
        if (!found) {
          setActiveSection("About");
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setMenuOpen(false);
    if (pathname === "/" && item.targetId) {
      const el = document.getElementById(item.targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
        setActiveSection(item.label);
      }
    }
  };

  const isItemActive = (item: NavItem) => {
    if (pathname === "/") {
      return activeSection === item.label;
    }
    return pathname === item.href || pathname.startsWith(item.href + "/");
  };

  return (
    <>
      {/* Hidden SVG Gooey Metaball Filter — applied ONLY to the dark outer shell */}
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <filter id="aboichuk-gooey-nav">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Mobile-only backdrop when drawer is open */}
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="sm:hidden fixed inset-0 z-40 bg-[#050814]/30 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* Mobile-only expandable dark Menu sheet (matching reference image 3) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="sm:hidden fixed bottom-[82px] inset-x-4 z-50 rounded-[28px] bg-[#111216] text-white border border-white/10 shadow-[0_28px_72px_rgba(3,7,28,0.58)] p-6"
          >
            <nav aria-label="Mobile Navigation" className="divide-y divide-white/10 mb-6">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleItemClick(e, item)
                  }
                  className="block py-4 first:pt-1 text-[17px] font-medium text-white/95 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Social app icons row */}
            <div className="flex items-center justify-between gap-2 mb-6">
              {mobileSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-[10px] overflow-hidden flex items-center justify-center flex-shrink-0 bg-[#0D1117] border border-white/10 active:scale-95 transition-transform"
                >
                  {s.github ? (
                    <SiGithub className="w-6 h-6 text-white" />
                  ) : (
                    <Image
                      src={s.src!}
                      alt={s.label}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover scale-[1.05]"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Action buttons */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setBookOpen(true);
                }}
                className="w-full h-12 rounded-full bg-white text-[#141628] text-[15px] font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center">
                  <FiVideo className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>Book a call</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setBriefOpen(true);
                }}
                className="w-full h-12 rounded-full bg-[#1C1E24] border border-white/15 text-white text-[15px] font-medium flex items-center justify-center active:scale-[0.98] transition-transform cursor-pointer"
              >
                Send a brief
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        <motion.header
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 sm:bottom-6 left-0 w-full z-50 flex justify-center px-3 pointer-events-none select-none"
        >
            {/* MOBILE-ONLY Gooey 2-Part Pill ([Avatar] + [Menu ≡/×]) */}
            <div
              className="sm:hidden pointer-events-auto relative flex items-center"
              style={{
                filter: "drop-shadow(0 16px 36px rgba(3, 7, 28, 0.52))",
              }}
            >
              {/* Liquid gooey dark backing */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center gap-[5px] pointer-events-none"
                style={{ filter: "url(#aboichuk-gooey-nav)" }}
              >
                <div className="w-[54px] h-[54px] rounded-full bg-[#06091A] flex-shrink-0" />
                <div className="w-[126px] h-[54px] rounded-full bg-[#06091A] flex-shrink-0" />
              </div>

              {/* Foreground Avatar + Menu Toggle */}
              <div className="relative z-10 flex items-center gap-[5px]">
                <Link
                  href="/"
                  aria-label="Home — Darani Viswanathan"
                  onClick={() => setMenuOpen(false)}
                  className="w-[54px] h-[54px] p-[6px] flex items-center justify-center rounded-full flex-shrink-0"
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-white/25 bg-[#0A1344]">
                    <Image
                      src="/images/darani-avatar.png"
                      alt="Darani Viswanathan"
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className="w-[126px] h-[54px] p-[6px] flex items-center justify-center cursor-pointer"
                >
                  <div className="w-full h-full rounded-full bg-white/[0.06] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center gap-2 text-white text-[14px] font-medium">
                    <span>Menu</span>
                    {menuOpen ? (
                      <FiX className="w-4 h-4 stroke-[2]" />
                    ) : (
                      <FiMenu className="w-4 h-4 stroke-[2]" />
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* DESKTOP & TABLET (unchanged): Outer Container with Gooey Drop Shadow */}
            <nav
              role="navigation"
              aria-label="Primary Floating Navigation"
              className="hidden sm:flex pointer-events-auto relative items-center"
              style={{
                filter: "drop-shadow(0 16px 36px rgba(3, 7, 28, 0.52))",
              }}
            >
              {/* LAYER 1: Liquid Gooey Dark Shell (exact concave necks between the 3 pills) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center gap-[5px] sm:gap-[7px] pointer-events-none"
                style={{ filter: "url(#aboichuk-gooey-nav)" }}
              >
                {/* Left circle backing */}
                <div className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] rounded-full bg-[#06091A] flex-shrink-0" />
                {/* Center nav capsule backing (matches foreground nav width exactly) */}
                <div className="h-[50px] sm:h-[54px] flex-1 min-w-0 rounded-full bg-[#06091A]" />
                {/* Right CTA pill backing */}
                <div className="w-[50px] sm:w-[152px] h-[50px] sm:h-[54px] rounded-full bg-[#06091A] flex-shrink-0" />
              </div>

              {/* LAYER 2: Razor-Sharp Foreground Controls & Luminous Inner Bevels */}
              <div className="relative z-10 flex items-center gap-[5px] sm:gap-[7px]">
                {/* 1. Left Circular Avatar / Brand Mark */}
                <Link
                  href="/"
                  aria-label="Home — Darani Viswanathan"
                  className="w-[50px] h-[50px] sm:w-[54px] sm:h-[54px] p-[6px] flex items-center justify-center rounded-full flex-shrink-0 group"
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-white/25 group-hover:ring-white/60 transition-all duration-300 bg-[#0A1344]">
                    <Image
                      src="/images/darani-avatar.png"
                      alt="Darani Viswanathan"
                      fill
                      sizes="44px"
                      className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </Link>

                {/* 2. Center Recessed Glass Navigation Pill */}
                <div className="h-[50px] sm:h-[54px] p-[6px] flex items-center">
                  <div className="h-full px-1.5 sm:px-2 flex items-center gap-0.5 sm:gap-1 rounded-full bg-white/[0.06] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
                    {navItems.map((item) => {
                      const active = isItemActive(item);
                      const hideOnTiny = item.label === "Experience" || item.label === "Resume";
                      return (
                        <React.Fragment key={item.label}>
                          {item.dividerBefore && (
                            <span
                              aria-hidden="true"
                              className="hidden sm:block w-px h-3.5 bg-white/20 mx-1"
                            />
                          )}
                          <Link
                            href={item.href}
                            onClick={(e: React.MouseEvent<HTMLAnchorElement>) =>
                              handleItemClick(e, item)
                            }
                            className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13.5px] leading-none transition-colors duration-200 whitespace-nowrap ${
                              hideOnTiny ? "hidden sm:inline-flex" : "inline-flex"
                            } items-center justify-center ${
                              active
                                ? "text-white font-semibold"
                                : "text-[#9CA7C4] hover:text-white font-medium"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="aboichukActivePill"
                                transition={{
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 32,
                                }}
                                className="absolute inset-0 rounded-full bg-white/[0.14] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                              />
                            )}
                            <span className="relative z-10">{item.label}</span>
                          </Link>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Right Specular "Book a call" CTA Pill (opens interactive modal) */}
                <button
                  type="button"
                  onClick={() => setBookOpen(true)}
                  aria-label="Book a call — Contact Darani"
                  className="h-[50px] sm:h-[54px] p-[6px] flex items-center flex-shrink-0 group cursor-pointer"
                >
                  <div
                    className="h-full w-[38px] sm:w-[140px] rounded-full flex items-center justify-center gap-2 border border-white/25 group-hover:border-white/55 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-1px_6px_rgba(127,154,209,0.25)] overflow-hidden relative"
                    style={{
                      background:
                        "radial-gradient(120% 140% at 85% 90%, rgba(127, 154, 209, 0.34) 0%, rgba(30, 50, 120, 0.22) 45%, rgba(18, 22, 42, 0.92) 100%)",
                    }}
                  >
                    {/* Subtle diagonal silk sheen */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none opacity-45 group-hover:opacity-70 transition-opacity duration-300"
                      style={{
                        background:
                          "linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.22) 48%, transparent 64%)",
                      }}
                    />
                    <span className="relative z-10 w-5 h-5 rounded-md bg-gradient-to-br from-[#FFE14D] to-[#F59E0B] text-[#1A1300] flex items-center justify-center shadow-[0_0_12px_rgba(255,214,64,0.45)] flex-shrink-0">
                      <FiVideo className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span className="relative z-10 hidden sm:inline text-[13.5px] font-semibold text-white tracking-[-0.01em] whitespace-nowrap">
                      Book a call
                    </span>
                  </div>
                </button>
              </div>
            </nav>
          </motion.header>
      </AnimatePresence>

      <BookCallModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <ProjectBriefModal isOpen={briefOpen} onClose={() => setBriefOpen(false)} />
    </>
  );
};

export default GlassHeader;
