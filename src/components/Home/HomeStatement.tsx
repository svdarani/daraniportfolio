"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function HighlightWord({
  children,
  variant = "underline",
  color = "#7F9AD1",
}: {
  children: React.ReactNode;
  variant?: "underline" | "circle";
  color?: string;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap mx-0.5">
      <span className="relative z-10 text-white">{children}</span>
      {variant === "underline" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 18"
          fill="none"
          preserveAspectRatio="none"
          className="absolute -bottom-1 left-[-4%] w-[108%] h-[14px] pointer-events-none z-0"
        >
          <motion.path
            d="M3 12C55 5 140 3 217 11"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.72 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 72"
          fill="none"
          preserveAspectRatio="none"
          className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] pointer-events-none z-0"
        >
          <motion.path
            d="M16 36C14 14 78 6 142 8C206 10 248 20 245 38C242 56 186 66 120 65C54 64 12 52 24 28"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      )}
    </span>
  );
}

function TooltipRole({
  label,
  detail,
}: {
  label: string;
  detail: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-block cursor-pointer border-b border-dashed border-[#B8C8EB]/60 text-white hover:text-[#DCE4F5] transition-colors"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
    >
      {label}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.16 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 px-3 py-1.5 rounded-xl bg-white text-[#070B1E] text-xs font-medium whitespace-nowrap shadow-[0_12px_28px_rgba(3,7,28,0.45)] z-30 pointer-events-none"
          >
            {detail}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export const HomeStatement: React.FC = () => {
  return (
    <section
      id="about"
      className="navy-surface w-full py-24 sm:py-32 lg:py-36 text-white relative overflow-hidden"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center md:text-left">
        <div className="text-[11px] uppercase tracking-[0.2em] text-[#B8C4E4] font-medium mb-8">
          ABOUT
        </div>

        <div className="space-y-8 text-[24px] sm:text-[32px] lg:text-[38px] font-normal leading-[1.36] tracking-[-0.025em] text-[#B8C4E4]">
          <p>
            Third-year B.Tech student in Artificial Intelligence &amp; Data Science with{" "}
            <HighlightWord variant="underline" color="#3B66FF">
              20+ months
            </HighlightWord>{" "}
            of hands-on experience across graphic design, UI/UX design, web development, and branding.
          </p>

          <p>
            At{" "}
            <TooltipRole
              label="Aakam Shine Incubation Centre"
              detail="UI/UX & Branding Intern · Nov 2025 – Jan 2026"
            />
            , I designed{" "}
            <HighlightWord variant="circle" color="#7F9AD1">
              20+ UI screens
            </HighlightWord>{" "}
            and{" "}
            <HighlightWord variant="underline" color="#93B2F8">
              100+ promotional designs
            </HighlightWord>
            , alongside work at{" "}
            <TooltipRole
              label="Aakam360 Venture Studio"
              detail="Venture Branding & Design Intern · Sep 2025 – Oct 2025"
            />
            ,{" "}
            <TooltipRole
              label="StartNet Ventures Pvt. Ltd."
              detail="Graphic Designer Intern · Jan 2025 – Apr 2025"
            />{" "}
            and{" "}
            <TooltipRole
              label="Artza Designs"
              detail="Design Strategist & Founder · Apr 2025 – Present"
            />
            .
          </p>

          <p>
            Skilled in creating responsive websites, designing user-friendly interfaces, and developing creative digital solutions using modern design and development tools.
          </p>
        </div>
      </div>
    </section>
  );
};
