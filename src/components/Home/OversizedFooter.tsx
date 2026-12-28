"use client";

import React from "react";
import Link from "next/link";
import { socialsData } from "@/data/socials";

export const OversizedFooter: React.FC = () => {
  const linkedin = socialsData.links.find((l) => l.platform === "LinkedIn");
  const github = socialsData.links.find((l) => l.platform === "GitHub");

  const navLinks = [
    { label: "ABOUT", href: "/about" },
    { label: "SKILLS", href: "/skills" },
    { label: "EXPERIENCE", href: "/experience" },
    { label: "PROJECTS", href: "/projects" },
    { label: "CONTACT", href: "/contact" },
  ];

  return (
    <footer className="w-full bg-white text-[#070B1E] pt-6 sm:pt-10 pb-24 sm:pb-28 px-5 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        {/* Giant Subtle Watermark Wordmark matching reference footer */}
        <div className="w-full overflow-hidden py-4 sm:py-6 select-none">
          <svg
            viewBox="0 0 1000 215"
            className="w-full h-auto select-none block overflow-visible text-[#EEF1F7]"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="darani"
          >
            <text
              x="500"
              y="185"
              textAnchor="middle"
              fontFamily="'Chillax', -apple-system, BlinkMacSystemFont, sans-serif"
              fontWeight="700"
              fontSize="240"
              letterSpacing="-0.04em"
              className="select-none lowercase"
            >
              darani
            </text>
          </svg>
        </div>

        {/* Bottom 3-Column Footer Row matching reference */}
        <div className="pt-6 border-t border-[#E6EBF5] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left: Soft Pill Navigation Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-[#DCE2EE] hover:bg-[#0F2BD8] text-[#070B1E] hover:text-white text-[11px] font-medium tracking-wide transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Center: Address, Email, Phone */}
          <div className="text-[11px] sm:text-xs text-[#4C5775] md:text-center leading-relaxed space-y-0.5">
            <div>{socialsData.location}</div>
            <div>
              <a
                href={`mailto:${socialsData.email}`}
                className="hover:text-[#0F2BD8] transition-colors"
              >
                {socialsData.email}
              </a>
            </div>
            <div>
              <a
                href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                className="hover:text-[#0F2BD8] transition-colors"
              >
                {socialsData.phone}
              </a>
            </div>
          </div>

          {/* Right: LinkedIn & GitHub */}
          <div className="flex items-center gap-4 text-[11px] sm:text-xs font-medium text-[#070B1E]">
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0F2BD8] transition-colors"
              >
                LinkedIn
              </a>
            )}
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0F2BD8] transition-colors"
              >
                GitHub
              </a>
            )}
            <Link
              href="/resume"
              className="hover:text-[#0F2BD8] transition-colors"
            >
              Resume
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
