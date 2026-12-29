"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { FaEnvelope, FaFileLines, FaPhone } from "react-icons/fa6";
import { socialsData } from "@/data/socials";

type Token =
  | { kind: "word"; text: string }
  | { kind: "marker"; text: string }
  | { kind: "circlePink"; text: string }
  | { kind: "circleCyan"; text: string }
  | { kind: "tip"; text: string; detail: string };

const paragraphs: Token[][] = [
  [
    { kind: "word", text: "Third-year" },
    { kind: "word", text: "B.Tech" },
    { kind: "word", text: "student" },
    { kind: "word", text: "in" },
    { kind: "word", text: "Artificial" },
    { kind: "word", text: "Intelligence" },
    { kind: "word", text: "&" },
    { kind: "word", text: "Data" },
    { kind: "word", text: "Science" },
    { kind: "word", text: "with" },
    { kind: "marker", text: "20+ months" },
    { kind: "word", text: "of" },
    { kind: "word", text: "hands-on" },
    { kind: "word", text: "experience" },
    { kind: "word", text: "across" },
    { kind: "word", text: "graphic" },
    { kind: "word", text: "design," },
    { kind: "word", text: "UI/UX" },
    { kind: "word", text: "design," },
    { kind: "word", text: "web" },
    { kind: "word", text: "development," },
    { kind: "word", text: "and" },
    { kind: "word", text: "branding." },
  ],
  [
    { kind: "word", text: "At" },
    {
      kind: "tip",
      text: "Aakam Shine Incubation Centre",
      detail: "UI/UX & Branding Intern · Nov 2025 – Jan 2026",
    },
    { kind: "word", text: "I" },
    { kind: "word", text: "designed" },
    { kind: "circlePink", text: "20+ UI screens" },
    { kind: "word", text: "and" },
    { kind: "circleCyan", text: "100+ promotional designs," },
    { kind: "word", text: "alongside" },
    { kind: "word", text: "roles" },
    { kind: "word", text: "at" },
    {
      kind: "tip",
      text: "Aakam360 Venture Studio",
      detail: "Venture Branding & Design Intern · Sep 2025 – Oct 2025",
    },
    {
      kind: "tip",
      text: "StartNet Ventures Pvt. Ltd.",
      detail: "Graphic Designer Intern · Jan 2025 – Apr 2025",
    },
    { kind: "word", text: "and" },
    {
      kind: "tip",
      text: "Artza Designs.",
      detail: "Design Strategist & Founder · Apr 2025 – Present",
    },
  ],
  [
    { kind: "word", text: "Skilled" },
    { kind: "word", text: "in" },
    { kind: "word", text: "creating" },
    { kind: "word", text: "responsive" },
    { kind: "word", text: "websites," },
    { kind: "word", text: "designing" },
    { kind: "word", text: "user-friendly" },
    { kind: "word", text: "interfaces," },
    { kind: "word", text: "and" },
    { kind: "word", text: "developing" },
    { kind: "word", text: "creative" },
    { kind: "word", text: "digital" },
    { kind: "word", text: "solutions" },
    { kind: "word", text: "using" },
    { kind: "word", text: "modern" },
    { kind: "word", text: "tools." },
  ],
];

const totalTokens = paragraphs.reduce((sum, p) => sum + p.length, 0);

function ScrollToken({
  token,
  index,
  progress,
}: {
  token: Token;
  index: number;
  progress: MotionValue<number>;
}) {
  const [hovered, setHovered] = useState(false);

  const start = (index / totalTokens) * 0.85;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const strokeLength = useTransform(progress, [start, Math.min(1, end + 0.08)], [0, 1]);

  if (token.kind === "marker") {
    return (
      <motion.span style={{ opacity }} className="relative inline-block mx-1 px-2 py-0.5 whitespace-nowrap">
        <motion.span
          aria-hidden="true"
          style={{ scaleX: strokeLength, transformOrigin: "left center" }}
          className="absolute inset-0 rounded-[6px] bg-[#FFE64D] -rotate-[0.8deg] z-0"
        />
        <span className="relative z-10 text-[#141628] font-medium">{token.text}</span>
      </motion.span>
    );
  }

  if (token.kind === "circlePink" || token.kind === "circleCyan") {
    const color = token.kind === "circlePink" ? "#FF4D8D" : "#38BDF8";
    return (
      <motion.span style={{ opacity }} className="relative inline-block mx-1 whitespace-nowrap">
        <span className="relative z-10 text-[#141628] font-medium">{token.text}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 260 68"
          fill="none"
          preserveAspectRatio="none"
          className="absolute -inset-x-2.5 -inset-y-1.5 w-[calc(100%+20px)] h-[calc(100%+12px)] pointer-events-none z-0"
        >
          <motion.path
            d="M14 34C12 12 76 5 140 7C204 9 248 19 246 36C244 54 188 64 122 63C56 62 12 51 22 28"
            stroke={color}
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ pathLength: strokeLength }}
          />
        </svg>
      </motion.span>
    );
  }

  if (token.kind === "tip") {
    return (
      <motion.span
        style={{ opacity }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        tabIndex={0}
        className="relative inline-block mr-[0.26em] border-b border-dashed border-[#A0A3B5] text-[#141628] cursor-pointer outline-none"
      >
        {token.text}
        <AnimatePresence>
          {hovered && (
            <motion.span
              role="tooltip"
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 px-3 py-1.5 rounded-xl bg-[#141628] text-white text-xs font-medium whitespace-nowrap shadow-[0_12px_28px_rgba(20,22,40,0.22)] z-30 pointer-events-none"
            >
              {token.detail}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    );
  }

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {token.text}
    </motion.span>
  );
}

export const HomeStatement: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 52%"],
  });

  const linkedin = socialsData.links.find((l) => l.platform === "LinkedIn");
  const github = socialsData.links.find((l) => l.platform === "GitHub");

  const socialButtons = [
    linkedin && {
      label: "LinkedIn",
      href: linkedin.url,
      external: true,
      bg: "bg-[#0A66C2] text-white shadow-[0_6px_14px_rgba(10,102,194,0.3)]",
      icon: <SiLinkedin className="w-[22px] h-[22px]" />,
    },
    github && {
      label: "GitHub",
      href: github.url,
      external: true,
      bg: "bg-[#0D1117] text-white shadow-[0_6px_14px_rgba(13,17,23,0.28)]",
      icon: <SiGithub className="w-[23px] h-[23px]" />,
      dividerAfter: true,
    },
    {
      label: "Email",
      href: `mailto:${socialsData.email}`,
      external: false,
      bg: "bg-gradient-to-b from-[#2CA8FF] to-[#007AFF] text-white shadow-[0_6px_14px_rgba(0,122,255,0.28)]",
      icon: <FaEnvelope className="w-[20px] h-[20px]" />,
    },
    {
      label: "Call",
      href: `tel:${socialsData.phone.replace(/\s+/g, "")}`,
      external: false,
      bg: "bg-gradient-to-b from-[#4CD964] to-[#28A745] text-white shadow-[0_6px_14px_rgba(40,167,69,0.28)]",
      icon: <FaPhone className="w-[18px] h-[18px]" />,
    },
    {
      label: "Resume",
      href: "/resume",
      external: false,
      bg: "bg-gradient-to-b from-[#FF5EA0] to-[#EA4C89] text-white shadow-[0_6px_14px_rgba(234,76,137,0.28)]",
      icon: <FaFileLines className="w-[19px] h-[19px]" />,
    },
  ].filter(Boolean) as {
    label: string;
    href: string;
    external: boolean;
    bg: string;
    icon: React.ReactNode;
    dividerAfter?: boolean;
  }[];

  let runningIndex = 0;

  return (
    <section
      id="about"
      className="bg-white w-full py-24 sm:py-32 lg:py-36 text-[#141628] relative overflow-hidden"
    >
      <div
        ref={containerRef}
        className="max-w-[720px] mx-auto px-5 sm:px-8"
      >
        <div className="space-y-5 text-[clamp(26px,0.75vw+23px,32px)] font-medium leading-[1.34] tracking-[0.004em] text-[#141628]">
          {paragraphs.map((tokens, pIdx) => (
            <p key={pIdx} className="text-[clamp(26px,0.75vw+23px,32px)] font-medium leading-[1.34] tracking-[0.004em]">
              {tokens.map((token, tIdx) => {
                const idx = runningIndex++;
                return (
                  <ScrollToken
                    key={`${pIdx}-${tIdx}`}
                    token={token}
                    index={idx}
                    progress={scrollYProgress}
                  />
                );
              })}
            </p>
          ))}

          <p className="text-[#141628] text-[clamp(26px,0.75vw+23px,32px)] font-medium leading-[1.34] tracking-[0.004em] pt-1">
            Let&apos;s connect.
          </p>
        </div>

        {/* Floating Colored Brand Social Pill Dock (exact aboichuk.com 00:10 -> 00:11!) */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-2.5 rounded-full bg-white shadow-[0_14px_40px_rgba(20,22,40,0.09),0_2px_8px_rgba(20,22,40,0.05)] border border-[#E1E2E3]">
            {socialButtons.map((item) => {
              const cls = `group relative w-11 h-11 sm:w-[46px] sm:h-[46px] rounded-[13px] flex items-center justify-center transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 active:scale-95 ${item.bg}`;
              const node = item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className={cls}
                >
                  {item.icon}
                </a>
              ) : item.href.startsWith("/") ? (
                <Link
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className={cls}
                >
                  {item.icon}
                </Link>
              ) : (
                <a
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className={cls}
                >
                  {item.icon}
                </a>
              );
              return (
                <React.Fragment key={item.label}>
                  {node}
                  {item.dividerAfter && (
                    <span
                      aria-hidden="true"
                      className="w-px h-7 bg-[#E1E2E3] mx-0.5 flex-shrink-0"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
