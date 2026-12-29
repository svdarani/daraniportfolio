"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { SiGithub } from "react-icons/si";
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
  const [hoveredDock, setHoveredDock] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 52%"],
  });

  const linkedin = socialsData.links.find((l) => l.platform === "LinkedIn");
  const github = socialsData.links.find((l) => l.platform === "GitHub");
  const whatsappDigits = socialsData.phone.replace(/\D/g, "");

  const socialButtons: {
    id: string;
    label: string;
    tooltip: string;
    href: string;
    external: boolean;
    src?: string;
    imgClass?: string;
    customIcon?: React.ReactNode;
    shadow: string;
    dividerAfter?: boolean;
  }[] = [
    {
      id: "behance",
      label: "Behance",
      tooltip: "Case studies on Behance",
      href: "#works",
      external: false,
      src: "/images/social/behance.png",
      imgClass: "scale-[1.02]",
      shadow: "shadow-[0_6px_14px_rgba(0,87,255,0.28)]",
    },
    {
      id: "github",
      label: "GitHub",
      tooltip: "Projects Repo on GitHub",
      href: github?.url ?? "https://github.com/svdarani",
      external: true,
      customIcon: (
        <span className="w-full h-full bg-[#0D1117] text-white flex items-center justify-center">
          <SiGithub className="w-[22px] h-[22px] sm:w-[29px] sm:h-[29px]" />
        </span>
      ),
      shadow: "shadow-[0_6px_14px_rgba(13,17,23,0.28)]",
    },
    {
      id: "pinterest",
      label: "Pinterest",
      tooltip: "Social Creatives on Pinterest",
      href: "#works",
      external: false,
      src: "/images/social/pinterest.jpg",
      imgClass: "scale-[1.02]",
      shadow: "shadow-[0_6px_14px_rgba(189,8,28,0.26)]",
      dividerAfter: true,
    },
    {
      id: "mail",
      label: "Mail",
      tooltip: "Email me",
      href: `mailto:${socialsData.email}`,
      external: false,
      src: "/images/social/mail.webp",
      imgClass: "scale-[1.06]",
      shadow: "shadow-[0_6px_14px_rgba(0,122,255,0.26)]",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      tooltip: "LinkedIn profile",
      href: linkedin?.url ?? "https://in.linkedin.com/in/darani-viswanathan",
      external: true,
      src: "/images/social/linkedin.jpg",
      imgClass: "scale-[1.04]",
      shadow: "shadow-[0_6px_14px_rgba(10,102,194,0.26)]",
    },
    {
      id: "instagram",
      label: "Instagram",
      tooltip: "Social Media Posts",
      href: "#contact",
      external: false,
      src: "/images/social/instagram.jpg",
      imgClass: "scale-[1.04]",
      shadow: "shadow-[0_6px_14px_rgba(225,48,108,0.26)]",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      tooltip: "Message on WhatsApp",
      href: `https://wa.me/${whatsappDigits}`,
      external: true,
      src: "/images/social/whatsapp.jpg",
      imgClass: "scale-[1.04]",
      shadow: "shadow-[0_6px_14px_rgba(37,211,102,0.26)]",
    },
  ];

  let runningIndex = 0;

  return (
    <section
      id="about"
      className="bg-white w-full pt-4 sm:pt-8 lg:pt-10 pb-24 sm:pb-32 text-[#141628] relative overflow-hidden"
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

        {/* Floating App-Icon Social Pill Dock with Hover Tooltip Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 pt-10 flex justify-center"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-[18px] sm:rounded-[20px] bg-white shadow-[0_16px_44px_rgba(20,22,40,0.09),0_2px_8px_rgba(20,22,40,0.05)] border border-[#ECEDF2]">
            {socialButtons.map((item) => {
              const isHovered = hoveredDock === item.id;
              const tileClass = `relative w-9 h-9 sm:w-[46px] sm:h-[46px] rounded-[8px] sm:rounded-[10px] overflow-hidden flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-110 group-focus-visible:-translate-y-1.5 group-focus-visible:scale-110 active:scale-95 ${item.shadow}`;
              const media = item.customIcon ? (
                item.customIcon
              ) : (
                <Image
                  src={item.src!}
                  alt={item.label}
                  width={46}
                  height={46}
                  className={`w-full h-full object-cover ${item.imgClass ?? ""}`}
                />
              );

              return (
                <React.Fragment key={item.id}>
                  <div
                    className="relative group"
                    onMouseEnter={() => setHoveredDock(item.id)}
                    onMouseLeave={() => setHoveredDock(null)}
                  >
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          role="tooltip"
                          initial={{ opacity: 0, y: 6, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.95 }}
                          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                          className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-4 py-2 rounded-full bg-white text-[#4C4D61] text-[13px] font-normal leading-none whitespace-nowrap shadow-[0_10px_28px_rgba(20,22,40,0.12),0_2px_6px_rgba(20,22,40,0.06)] border border-[#F0F1F5] pointer-events-none z-30"
                        >
                          {item.tooltip}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={item.tooltip}
                      onFocus={() => setHoveredDock(item.id)}
                      onBlur={() => setHoveredDock(null)}
                      className="block focus:outline-none"
                    >
                      <span className={tileClass}>{media}</span>
                    </a>
                  </div>

                  {item.dividerAfter && (
                    <span
                      aria-hidden="true"
                      className="w-px h-6 sm:h-7 bg-[#E1E2E3] mx-0.5 flex-shrink-0"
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
