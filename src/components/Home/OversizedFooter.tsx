"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { SiLinkedin, SiGithub } from "react-icons/si";
import { profileData } from "@/data/profile";
import { socialsData } from "@/data/socials";

export const OversizedFooter: React.FC = () => {
  const linkedin = socialsData.links.find((l) => l.platform === "LinkedIn");
  const github = socialsData.links.find((l) => l.platform === "GitHub");

  return (
    <footer className="w-full px-3 sm:px-6 lg:px-8 pb-6 sm:pb-10 pt-10 sm:pt-16 bg-white dark:bg-black text-neutral-900 dark:text-white transition-colors duration-300">
      {/* Outer Floating Rounded Card Container */}
      <div className="max-w-[1400px] mx-auto rounded-[32px] sm:rounded-[48px] lg:rounded-[56px] bg-[#F4F4F6] dark:bg-[#121214] border border-neutral-200/90 dark:border-white/10 p-7 sm:p-12 lg:p-16 pb-5 sm:pb-7 relative overflow-hidden transition-colors shadow-xs">
        
        {/* Top 4-Column Header Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start pb-10 sm:pb-14">
          
          {/* Column 1: Exact Headline from Doc */}
          <div className="lg:col-span-4 pr-0 lg:pr-4">
            <p className="font-outfit font-medium text-lg sm:text-[21px] leading-[1.3] text-neutral-950 dark:text-white max-w-[320px] tracking-tight">
              {profileData.headline}
            </p>
          </div>

          {/* Column 2: Explore Navigation */}
          <div className="lg:col-span-2">
            <span className="text-xs sm:text-[13px] font-medium text-neutral-500 dark:text-neutral-400 block mb-3">
              Explore
            </span>
            <ul className="space-y-1.5 text-xs sm:text-[13px] font-normal text-neutral-700 dark:text-neutral-300">
              <li>
                <Link
                  href="/about"
                  className="hover:text-black dark:hover:text-white transition-colors block py-0.5"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="hover:text-black dark:hover:text-white transition-colors block py-0.5"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-black dark:hover:text-white transition-colors block py-0.5"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="hover:text-black dark:hover:text-white transition-colors block py-0.5"
                >
                  Resume
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-black dark:hover:text-white transition-colors block py-0.5"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Profiles (Only links present in Google Doc) */}
          <div className="lg:col-span-3">
            <span className="text-xs sm:text-[13px] font-medium text-neutral-500 dark:text-neutral-400 block mb-3">
              Profiles
            </span>
            <div className="flex flex-col gap-2.5 text-xs sm:text-[13px]">
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors group"
                >
                  <span className="w-4 h-4 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                    <SiLinkedin className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">{linkedin.username}</span>
                </a>
              )}

              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors group"
                >
                  <span className="w-4 h-4 rounded-full bg-[#24292F] text-white flex items-center justify-center shrink-0">
                    <SiGithub className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">@{github.username}</span>
                </a>
              )}

              <a
                href={`mailto:${socialsData.email}`}
                className="text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors truncate"
              >
                {socialsData.email}
              </a>
            </div>
          </div>

          {/* Column 4: Interactive Action Blocks */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <Link href="/contact" className="group block py-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-outfit font-semibold text-base sm:text-lg text-[#E63946] dark:text-[#FF5A5F] group-hover:opacity-90 transition-opacity">
                  Contact
                </span>
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#E63946] dark:bg-[#FF5A5F] text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-45 transition-transform duration-300 shrink-0 shadow-xs">
                  <FiArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </div>
              <span className="text-[12px] sm:text-[13px] text-neutral-500 dark:text-neutral-400 block mt-0.5">
                {socialsData.phone}
              </span>
            </Link>

            <div className="w-full h-px bg-neutral-300/60 dark:bg-white/10 my-3.5" />

            <Link href="/resume" className="group block py-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-outfit font-semibold text-base sm:text-lg text-neutral-950 dark:text-white group-hover:opacity-90 transition-opacity">
                  Resume
                </span>
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center group-hover:scale-110 group-hover:rotate-45 transition-transform duration-300 shrink-0 shadow-xs">
                  <FiArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </div>
              <span className="text-[12px] sm:text-[13px] text-neutral-500 dark:text-neutral-400 block mt-0.5">
                View full resume
              </span>
            </Link>
          </div>
        </div>

        {/* Massive Geometric Lowercase Wordmark ("darani") */}
        <div className="w-full overflow-hidden pt-6 sm:pt-10 pb-2 select-none">
          <svg
            viewBox="0 0 1000 215"
            className="w-full h-auto select-none block overflow-visible text-neutral-950 dark:text-white"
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
              letterSpacing="-0.05em"
              className="select-none lowercase"
            >
              darani
            </text>
          </svg>
        </div>

        {/* Bottom Sub-Footer Info Row */}
        <div className="pt-4 sm:pt-6 border-t border-neutral-300/40 dark:border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 select-none">
          <div>
            <span>Darani Viswanathan &copy; {new Date().getFullYear()}</span>
          </div>
          <div className="font-mono text-neutral-600 dark:text-neutral-400">
            <span>{socialsData.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
