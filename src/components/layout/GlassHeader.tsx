"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiVideo } from "react-icons/fi";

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
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("About");

  useEffect(() => {
    const handleScroll = () => {
      if (pathname === "/") {
        const heroEl = document.getElementById("hero-section");
        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          const passedHero = window.scrollY > 300 || rect.bottom <= 350;
          setIsVisible(passedHero);
        } else {
          setIsVisible(window.scrollY > 250);
        }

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
      } else {
        setIsVisible(true);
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

      <AnimatePresence>
        {isVisible && (
          <motion.header
            initial={{ opacity: 0, y: -26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-3.5 sm:top-5 left-0 w-full z-50 flex justify-center px-3 pointer-events-none select-none"
          >
            {/* Outer Container with Gooey Drop Shadow */}
            <nav
              role="navigation"
              aria-label="Primary Floating Navigation"
              className="pointer-events-auto relative flex items-center"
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

                {/* 3. Right Specular "Book a call" / Contact Pill */}
                <Link
                  href="/contact"
                  aria-label="Book a call — Contact Darani"
                  className="h-[50px] sm:h-[54px] p-[6px] flex items-center flex-shrink-0 group"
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
                </Link>
              </div>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
};

export default GlassHeader;
