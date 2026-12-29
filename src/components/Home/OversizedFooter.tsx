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
    <footer className="w-full bg-white text-[#141628] pt-6 sm:pt-10 pb-24 sm:pb-28 px-5 sm:px-8 border-t border-[#E1E2E3] relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        {/* Giant Subtle Watermark Wordmark */}
        <div className="w-full overflow-hidden py-4 sm:py-6 select-none">
          <svg
            viewBox="0 0 1000 215"
            className="w-full h-auto select-none block overflow-visible text-[#F1F2F6]"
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

        {/* Bottom 3-Column Footer Row */}
        <div className="pt-6 border-t border-[#E1E2E3] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-[#F3F4F7] hover:bg-[#141628] text-[#141628] hover:text-white text-[11px] font-medium tracking-wide transition-colors border border-[#E1E2E3]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="text-[11px] sm:text-xs text-[#4C4D61] md:text-center leading-relaxed space-y-0.5">
            <div>{socialsData.location}</div>
            <div>
              <a
                href={`mailto:${socialsData.email}`}
                className="hover:text-[#141628] transition-colors"
              >
                {socialsData.email}
              </a>
            </div>
            <div>
              <a
                href={`tel:${socialsData.phone.replace(/\s+/g, "")}`}
                className="hover:text-[#141628] transition-colors"
              >
                {socialsData.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs font-medium text-[#141628]">
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                LinkedIn
              </a>
            )}
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                GitHub
              </a>
            )}
            <Link href="/resume" className="hover:opacity-70 transition-opacity">
              Resume
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
