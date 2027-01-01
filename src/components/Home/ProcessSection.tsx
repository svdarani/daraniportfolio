"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface ProcessStep {
  num: number;
  title: string;
  description: string;
  labels: [string, string, string];
  layout: "left" | "stack" | "right";
}

const STEPS: ProcessStep[] = [
  {
    num: 1,
    title: "Meeting & briefing",
    description: "A first call to agree on the goal and what success looks like",
    labels: ["Conversation", "Requirements", "Goal"],
    layout: "left",
  },
  {
    num: 2,
    title: "Design strategy",
    description:
      "Before any screens, we map the user journey and agree on the look with a moodboard",
    labels: ["User journey", "Moodboard", "Direction"],
    layout: "left",
  },
  {
    num: 3,
    title: "Prototype in code",
    description:
      "Your key flows become a working prototype within days, ready to try on any device and share with your team before anything is final",
    labels: ["UI controls", "Form fields", "Key flows"],
    layout: "stack",
  },
  {
    num: 4,
    title: "Production build",
    description:
      "The approved prototype becomes the real product, with responsive layouts, accessibility built in and every error handled, ready for real users",
    labels: ["Accessibility", "Error handling", "Responsive"],
    layout: "right",
  },
  {
    num: 5,
    title: "Testing & launch",
    description: "We test every screen and state, then go live",
    labels: ["Tests passed", "Page speed", "Live results"],
    layout: "left",
  },
];

/** Halftone dot fill pattern helper */
const HalftonePattern: React.FC<{ id?: string }> = ({ id = "proc-ht" }) => (
  <defs>
    <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="1.6" cy="1.6" r="0.65" fill="#141628" fillOpacity="0.4" />
    </pattern>
  </defs>
);

/** Word-by-word staggered blur/rise text matching the video */
const WordReveal: React.FC<{
  text: string;
  className?: string;
  baseDelay?: number;
}> = ({ text, className = "", baseDelay = 0 }) => {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0.08, y: 7, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -5, filter: "blur(4px)" }}
          transition={{
            duration: 0.36,
            delay: baseDelay + i * 0.028,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`inline-block mr-[0.26em] ${className}`}
        >
          {word}
        </motion.span>
      ))}
    </>
  );
};

/* =====================================================================
   STEP 1: Video Call Browser (Left) + Conversation / Requirements / Goal
   ===================================================================== */
const Step1Art: React.FC = () => (
  <div className="relative w-full max-w-[580px] h-[255px] sm:h-[300px]" style={{ perspective: "1100px" }}>
    {/* Dashed perspective horizon guides */}
    <svg viewBox="0 0 600 320" fill="none" className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none" aria-hidden="true">
      <line x1="0" y1="160" x2="600" y2="160" stroke="#141628" strokeOpacity="0.35" strokeWidth="1" />
      <polygon points="10,160 110,60 515,82 590,160 515,238 110,260" stroke="#141628" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>

    {/* Plane 3: Goal (Target) */}
    <motion.div
      initial={{ opacity: 0, x: -70, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -22 }}
      className="absolute right-[2%] top-[16%] w-[26%] h-[68%] rounded-xl bg-white border border-[#141628] shadow-[0_8px_20px_rgba(20,22,40,0.06)] flex items-center justify-center z-[1]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Goal</span>
      <svg viewBox="0 0 90 110" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <HalftonePattern id="ht-target" />
        <circle cx="45" cy="55" r="34" fill="url(#ht-target)" />
        <circle cx="45" cy="55" r="24" fill="#fff" />
        <circle cx="45" cy="55" r="15" fill="url(#ht-target)" />
        <circle cx="45" cy="55" r="6" fill="#fff" />
        <circle cx="45" cy="55" r="2" fill="#141628" />
      </svg>
    </motion.div>

    {/* Plane 2: Requirements (Checklist) */}
    <motion.div
      initial={{ opacity: 0, x: -55, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -20 }}
      className="absolute right-[17%] top-[13%] w-[27%] h-[74%] rounded-xl bg-white border border-[#141628] shadow-[0_10px_24px_rgba(20,22,40,0.08)] flex items-center justify-center z-[2]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Requirements</span>
      <svg viewBox="0 0 90 120" className="w-3/4 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <rect x="12" y="16" width="66" height="90" rx="6" fill="#fff" />
        <rect x="30" y="10" width="30" height="12" rx="3" fill="#fff" />
        {[34, 52, 70, 88].map((y, idx) => (
          <g key={y}>
            <rect x="20" y={y} width="9" height="9" rx="1.5" />
            {idx < 2 && <path d={`M22 ${y + 5}l2.5 2.5 4-5`} strokeWidth="1.3" strokeLinecap="round" />}
            <line x1="34" y1={y + 4.5} x2={idx % 2 === 0 ? "68" : "60"} y2={y + 4.5} />
          </g>
        ))}
      </svg>
    </motion.div>

    {/* Plane 1: Conversation (Chat bubbles) */}
    <motion.div
      initial={{ opacity: 0, x: -40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -18 }}
      className="absolute right-[32%] top-[10%] w-[28%] h-[80%] rounded-xl bg-white border border-[#141628] shadow-[0_12px_28px_rgba(20,22,40,0.09)] flex items-center justify-center z-[3]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Conversation</span>
      <svg viewBox="0 0 100 120" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <path d="M12 24h46a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H26l-10 8v-8h-4a5 5 0 0 1-5-5V29a5 5 0 0 1 5-5Z" fill="#fff" />
        <line x1="18" y1="36" x2="50" y2="36" />
        <line x1="18" y1="44" x2="42" y2="44" />
        <path d="M40 62h44a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5h-4v8l-10-8H40a5 5 0 0 1-5-5V67a5 5 0 0 1 5-5Z" fill="#fff" />
        <line x1="46" y1="74" x2="78" y2="74" />
        <line x1="46" y1="82" x2="68" y2="82" />
      </svg>
    </motion.div>

    {/* Foreground Video Call Window */}
    <motion.div
      initial={{ opacity: 0, x: -16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -9 }}
      className="absolute left-[1%] top-[8%] w-[51%] sm:w-[47%] h-[84%] rounded-xl bg-white border border-[#141628] shadow-[0_16px_36px_rgba(20,22,40,0.12)] overflow-hidden z-[4]"
    >
      <svg viewBox="0 0 280 220" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.2">
        <HalftonePattern id="ht-s1" />
        <rect x="0" y="0" width="280" height="28" fill="url(#ht-s1)" stroke="none" />
        <line x1="0" y1="28" x2="280" y2="28" />
        <circle cx="14" cy="11" r="2.8" fill="#fff" />
        <circle cx="24" cy="11" r="2.8" fill="#fff" />
        <circle cx="34" cy="11" r="2.8" fill="#fff" />
        <rect x="52" y="16" width="210" height="8" rx="4" fill="#fff" />
        <rect x="10" y="38" width="260" height="148" rx="6" fill="#fff" />
        <line x1="140" y1="38" x2="140" y2="186" />
        {/* Left participant */}
        <path d="M52 106c0-18 12-30 26-30s24 12 24 30c0 12-4 20-9 26" />
        <circle cx="78" cy="100" r="16" fill="#fff" />
        <circle cx="73" cy="98" r="1.4" fill="#141628" />
        <circle cx="83" cy="98" r="1.4" fill="#141628" />
        <path d="M74 106c3 2.5 6 2.5 9 0" strokeLinecap="round" />
        <path d="M40 186c4-32 16-48 38-48s34 16 38 48" fill="#fff" />
        <path d="M98 148l16-14" strokeLinecap="round" />
        {/* Right participant */}
        <path d="M184 92c4-18 20-24 36-18 10 4 14 14 12 24" />
        <circle cx="208" cy="100" r="17" fill="#fff" />
        <circle cx="202" cy="98" r="1.4" fill="#141628" />
        <circle cx="214" cy="98" r="1.4" fill="#141628" />
        <path d="M203 107c3 2.5 7 2.5 10 0" strokeLinecap="round" />
        <path d="M168 186c5-32 17-48 40-48s35 16 40 48" fill="#fff" />
        <path d="M182 152l-16-14" strokeLinecap="round" />
        {/* Bottom controls */}
        <rect x="0" y="194" width="280" height="26" fill="url(#ht-s1)" stroke="none" />
        <line x1="0" y1="194" x2="280" y2="194" />
        <circle cx="122" cy="207" r="6" fill="#fff" />
        <circle cx="140" cy="207" r="6" fill="#fff" />
        <circle cx="158" cy="207" r="6" fill="#fff" />
      </svg>
    </motion.div>
  </div>
);

/* =====================================================================
   STEP 2: Whiteboard + Designer (Left) + User journey / Moodboard / Direction
   ===================================================================== */
const Step2Art: React.FC = () => (
  <div className="relative w-full max-w-[580px] h-[255px] sm:h-[300px]" style={{ perspective: "1100px" }}>
    <svg viewBox="0 0 600 320" fill="none" className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none" aria-hidden="true">
      <line x1="0" y1="160" x2="600" y2="160" stroke="#141628" strokeOpacity="0.35" strokeWidth="1" />
      <polygon points="10,160 110,60 515,82 590,160 515,238 110,260" stroke="#141628" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>

    {/* Plane 3: Direction (Compass) */}
    <motion.div
      initial={{ opacity: 0, x: -70, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -22 }}
      className="absolute right-[2%] top-[16%] w-[26%] h-[68%] rounded-xl bg-white border border-[#141628] shadow-[0_8px_20px_rgba(20,22,40,0.06)] flex items-center justify-center z-[1]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Direction</span>
      <svg viewBox="0 0 90 110" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <circle cx="45" cy="55" r="32" fill="#fff" />
        <circle cx="45" cy="55" r="25" strokeDasharray="2 3" />
        <path d="M45 26L52 55L45 84L38 55Z" fill="#fff" />
        <path d="M45 26L52 55L45 55Z" fill="#141628" fillOpacity="0.16" />
        <circle cx="45" cy="55" r="3" fill="#141628" />
      </svg>
    </motion.div>

    {/* Plane 2: Moodboard */}
    <motion.div
      initial={{ opacity: 0, x: -55, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -20 }}
      className="absolute right-[17%] top-[13%] w-[27%] h-[74%] rounded-xl bg-white border border-[#141628] shadow-[0_10px_24px_rgba(20,22,40,0.08)] flex items-center justify-center z-[2]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Moodboard</span>
      <svg viewBox="0 0 100 120" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <rect x="10" y="14" width="38" height="44" rx="4" fill="#fff" />
        <path d="M16 48l10-12 8 9 6-7 4 10H16Z" />
        <rect x="54" y="14" width="36" height="24" rx="4" fill="#fff" />
        <line x1="60" y1="24" x2="82" y2="24" />
        <circle cx="62" cy="54" r="7" fill="#fff" />
        <circle cx="80" cy="54" r="7" fill="#fff" />
        <rect x="10" y="68" width="80" height="36" rx="4" fill="#fff" />
        <line x1="18" y1="80" x2="62" y2="80" />
        <line x1="18" y1="90" x2="48" y2="90" />
      </svg>
    </motion.div>

    {/* Plane 1: User journey */}
    <motion.div
      initial={{ opacity: 0, x: -40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -18 }}
      className="absolute right-[32%] top-[10%] w-[28%] h-[80%] rounded-xl bg-white border border-[#141628] shadow-[0_12px_28px_rgba(20,22,40,0.09)] flex items-center justify-center z-[3]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">User journey</span>
      <svg viewBox="0 0 100 120" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <rect x="12" y="16" width="76" height="34" rx="4" fill="#fff" />
        <circle cx="28" cy="33" r="6" />
        <line x1="42" y1="29" x2="78" y2="29" />
        <line x1="42" y1="37" x2="68" y2="37" />
        <path d="M18 92L38 72L56 84L82 60" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
        <circle cx="18" cy="92" r="3" fill="#fff" />
        <circle cx="38" cy="72" r="3" fill="#fff" />
        <circle cx="56" cy="84" r="3" fill="#fff" />
        <circle cx="82" cy="60" r="3" fill="#fff" />
        <line x1="14" y1="102" x2="86" y2="102" strokeDasharray="3 3" />
      </svg>
    </motion.div>

    {/* Foreground Whiteboard + Designer Figure */}
    <motion.div
      initial={{ opacity: 0, x: -16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -9 }}
      className="absolute left-[1%] top-[8%] w-[51%] sm:w-[47%] h-[84%] flex items-center justify-center z-[4]"
    >
      <svg viewBox="0 0 280 230" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.2">
        <HalftonePattern id="ht-s2" />
        <rect x="10" y="18" width="210" height="148" rx="8" fill="#fff" />
        <rect x="18" y="26" width="194" height="132" rx="4" fill="url(#ht-s2)" fillOpacity="0.35" stroke="none" />
        {/* Rising graph */}
        <path d="M36 128L70 96L102 110L138 66L164 82L188 52" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="70" cy="96" r="3.5" fill="#fff" />
        <circle cx="138" cy="66" r="3.5" fill="#fff" />
        <circle cx="188" cy="52" r="3.5" fill="#fff" />
        {/* Sticky notes */}
        {[34, 62, 152, 178].map((x) => (
          <rect key={x} x={x} y="34" width="18" height="18" rx="2" fill="#fff" />
        ))}
        {/* Stand legs */}
        <path d="M30 166v44M200 166v44M16 210h28M186 210h28" strokeLinecap="round" />
        {/* Designer figure standing right */}
        <circle cx="230" cy="84" r="10" fill="#fff" />
        <path d="M214 148c0-26 6-46 16-46s16 20 16 46v18h-32Z" fill="#fff" />
        <path d="M214 114l-18-16M222 166l-4 46M238 166l6 46" strokeLinecap="round" />
      </svg>
    </motion.div>
  </div>
);

/* =====================================================================
   STEP 3: HORIZONTAL EXPLODED ISOMETRIC STACK (exact 00:14 of video!)
   ===================================================================== */
const Step3Art: React.FC = () => (
  <div className="relative w-full max-w-[560px] h-[270px] sm:h-[310px] flex items-center justify-center">
    {/* Dashed guide lines */}
    <svg viewBox="0 0 560 310" fill="none" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <line x1="0" y1="158" x2="560" y2="158" stroke="#141628" strokeOpacity="0.28" strokeWidth="1" />
      <polygon points="150,48 480,104 370,280 78,196" stroke="#141628" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
    </svg>

    {/* Left floating mono labels matching 00:14 */}
    <div className="hidden sm:flex flex-col justify-between h-[175px] absolute left-4 top-8 text-[11px] font-mono text-[#4C4D61] z-20 pointer-events-none">
      <span>Key flows</span>
      <span>Form fields</span>
      <span>UI controls</span>
    </div>

    {/* Stacked vertical isometric planes */}
    <div className="relative w-[300px] sm:w-[340px] h-[250px] sm:h-[280px]" style={{ perspective: "900px" }}>
      {/* Base Tablet Device */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX: 58, rotateZ: -26 }}
        className="absolute inset-x-0 bottom-0 h-[185px] rounded-[22px] bg-white border-2 border-[#141628] shadow-[0_18px_32px_rgba(20,22,40,0.14)] p-4 grid grid-cols-3 gap-2.5 z-[1]"
      >
        <div className="rounded-xl border border-[#141628]/70 bg-[#F4F6FA]" />
        <div className="rounded-xl border border-[#141628]/70 bg-white" />
        <div className="rounded-xl border border-[#141628]/70 bg-[#F4F6FA]" />
        <div className="col-span-3 h-3 rounded-full border border-[#141628]/50 bg-white mt-auto" />
      </motion.div>

      {/* Layer 1: UI controls */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: -28 }}
        transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX: 58, rotateZ: -26 }}
        className="absolute inset-x-2 bottom-2 h-[175px] rounded-[18px] bg-white/95 border border-[#141628] shadow-[0_10px_20px_rgba(20,22,40,0.08)] p-4 flex flex-col justify-center gap-3 z-[2]"
      >
        <div className="flex items-center gap-3">
          <span className="h-6 flex-1 rounded-full border border-[#141628]" />
          <span className="w-12 h-6 rounded-full border border-[#141628] flex items-center justify-end p-1">
            <span className="w-4 h-4 rounded-full bg-[#141628]" />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full border border-[#141628]" />
          <span className="w-5 h-5 rounded-full border border-[#141628] bg-[#141628]/20" />
          <span className="h-5 flex-1 rounded-full border border-[#141628] border-dashed" />
        </div>
      </motion.div>

      {/* Layer 2: Form fields */}
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: -68 }}
        transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX: 58, rotateZ: -26 }}
        className="absolute inset-x-2 bottom-2 h-[175px] rounded-[18px] bg-white/95 border border-[#141628] shadow-[0_10px_20px_rgba(20,22,40,0.08)] p-4 flex flex-col justify-between z-[3]"
      >
        <div className="h-7 rounded-lg border border-[#141628] px-3 flex items-center">
          <span className="h-1.5 w-20 rounded bg-[#141628]/50" />
        </div>
        <div className="h-7 rounded-lg border border-[#141628] px-3 flex items-center">
          <span className="h-1.5 w-28 rounded bg-[#141628]/40" />
        </div>
        <div className="h-10 rounded-lg border border-[#141628] border-dashed p-2">
          <span className="block h-1.5 w-16 rounded bg-[#141628]/30" />
        </div>
      </motion.div>

      {/* Layer 3: Key flows (top) */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: -112 }}
        transition={{ duration: 0.45, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX: 58, rotateZ: -26 }}
        className="absolute inset-x-2 bottom-2 h-[175px] rounded-[18px] bg-white/95 border border-[#141628] shadow-[0_12px_26px_rgba(20,22,40,0.1)] p-4 flex items-center justify-between gap-2 z-[4]"
      >
        <div className="flex-1 h-24 rounded-lg border border-[#141628] p-2 space-y-1.5">
          <div className="h-2 w-2/3 rounded bg-[#141628]/70" />
          <div className="h-1.5 w-full rounded bg-[#141628]/25" />
          <div className="h-1.5 w-4/5 rounded bg-[#141628]/25" />
        </div>
        <span className="text-sm text-[#141628] font-bold">→</span>
        <div className="flex-1 h-24 rounded-lg border border-[#141628] p-2 space-y-1.5">
          <div className="h-2 w-1/2 rounded bg-[#141628]/70" />
          <div className="h-8 rounded border border-[#141628]/50" />
        </div>
        <span className="text-sm text-[#141628] font-bold">→</span>
        <div className="w-12 h-24 rounded-lg border border-[#141628] flex items-center justify-center">
          <span className="w-5 h-5 rounded-full border border-[#141628]" />
        </div>
      </motion.div>
    </div>
  </div>
);

/* =====================================================================
   STEP 4: REVERSED — Laptop Code (Right) + Accessibility / Error / Responsive (Left)
   ===================================================================== */
const Step4Art: React.FC = () => (
  <div className="relative w-full max-w-[580px] h-[255px] sm:h-[300px]" style={{ perspective: "1100px" }}>
    <svg viewBox="0 0 600 320" fill="none" className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none" aria-hidden="true">
      <line x1="0" y1="160" x2="600" y2="160" stroke="#141628" strokeOpacity="0.35" strokeWidth="1" />
      <polygon points="10,160 85,82 490,60 590,160 490,260 85,238" stroke="#141628" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>

    {/* Plane 3 (far left): Responsive Mobile */}
    <motion.div
      initial={{ opacity: 0, x: 70, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: 22 }}
      className="absolute left-[2%] top-[18%] w-[16%] h-[66%] rounded-2xl bg-white border border-[#141628] shadow-[0_8px_20px_rgba(20,22,40,0.08)] flex flex-col items-center p-2 gap-1.5 z-[1]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Responsive</span>
      <span className="w-6 h-1 rounded-full bg-[#141628]/40" />
      <div className="w-full flex-1 rounded-lg border border-[#141628]/70 p-1 space-y-1">
        <div className="h-6 rounded bg-[#141628]/10 border border-[#141628]/30" />
        <div className="h-1.5 w-4/5 rounded bg-[#141628]/40" />
        <div className="h-1.5 w-3/5 rounded bg-[#141628]/25" />
      </div>
    </motion.div>

    {/* Plane 2 (mid left): Error handling */}
    <motion.div
      initial={{ opacity: 0, x: 55, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: 18 }}
      className="absolute left-[15%] top-[15%] w-[21%] h-[70%] rounded-xl bg-white border border-[#141628] shadow-[0_10px_24px_rgba(20,22,40,0.08)] flex flex-col items-center justify-center p-2.5 gap-2 z-[2]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Error handling</span>
      <svg viewBox="0 0 80 100" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.2">
        <path d="M40 16l24 42H16L40 16Z" fill="#fff" />
        <line x1="40" y1="30" x2="40" y2="44" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="40" cy="51" r="1.5" fill="#141628" />
        <rect x="14" y="68" width="52" height="10" rx="3" />
        <rect x="14" y="84" width="38" height="8" rx="3" strokeDasharray="3 2" />
      </svg>
    </motion.div>

    {/* Plane 1 (inner left): Accessibility */}
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: 14 }}
      className="absolute left-[31%] top-[13%] w-[22%] h-[74%] rounded-xl bg-white border border-[#141628] shadow-[0_12px_28px_rgba(20,22,40,0.09)] flex items-center justify-center p-2.5 z-[3]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Accessibility</span>
      <svg viewBox="0 0 80 100" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.2">
        <circle cx="40" cy="30" r="12" fill="#fff" />
        <circle cx="40" cy="24" r="3" />
        <path d="M33 31h14M40 31v7m-4 4l4-4 4 4" strokeLinecap="round" />
        <rect x="14" y="54" width="52" height="12" rx="4" />
        <text x="40" y="63" textAnchor="middle" fill="#141628" stroke="none" fontSize="8" fontFamily="monospace">AA+</text>
        <line x1="16" y1="78" x2="64" y2="78" />
        <line x1="22" y1="86" x2="58" y2="86" />
      </svg>
    </motion.div>

    {/* Foreground Laptop (RIGHT) */}
    <motion.div
      initial={{ opacity: 0, x: 18, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: 8 }}
      className="absolute right-[1%] top-[10%] w-[51%] sm:w-[49%] h-[80%] flex items-center justify-center z-[4]"
    >
      <svg viewBox="0 0 280 210" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.2">
        <HalftonePattern id="ht-s4" />
        <rect x="26" y="12" width="228" height="148" rx="10" fill="#fff" />
        <rect x="36" y="22" width="208" height="128" rx="4" fill="url(#ht-s4)" fillOpacity="0.35" />
        {/* Code lines */}
        {[40, 56, 72, 88, 104, 120, 134].map((y, idx) => (
          <rect
            key={y}
            x={idx % 3 === 1 ? "64" : "50"}
            y={y}
            width={[110, 84, 132, 68, 102, 92, 60][idx]}
            height="6"
            rx="3"
            fill="#fff"
          />
        ))}
        {/* Base */}
        <path d="M6 164h268l-14 26H20L6 164Z" fill="#fff" />
        <rect x="108" y="170" width="64" height="10" rx="3" />
      </svg>
    </motion.div>
  </div>
);

/* =====================================================================
   STEP 5: Rocket Launch + Clouds (Left) + Tests / Page speed / Live results
   ===================================================================== */
const Step5Art: React.FC = () => (
  <div className="relative w-full max-w-[580px] h-[255px] sm:h-[300px]" style={{ perspective: "1100px" }}>
    <svg viewBox="0 0 600 320" fill="none" className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none" aria-hidden="true">
      <line x1="0" y1="160" x2="600" y2="160" stroke="#141628" strokeOpacity="0.35" strokeWidth="1" />
      <polygon points="10,160 110,60 515,82 590,160 515,238 110,260" stroke="#141628" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>

    {/* Plane 3: Live results (Bar chart) */}
    <motion.div
      initial={{ opacity: 0, x: -70, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -22 }}
      className="absolute right-[2%] top-[16%] w-[26%] h-[68%] rounded-xl bg-white border border-[#141628] shadow-[0_8px_20px_rgba(20,22,40,0.06)] flex items-center justify-center z-[1]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Live results</span>
      <svg viewBox="0 0 90 110" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <line x1="12" y1="90" x2="80" y2="90" />
        <rect x="18" y="64" width="12" height="26" fill="#fff" />
        <rect x="38" y="48" width="12" height="42" fill="#fff" />
        <rect x="58" y="28" width="12" height="62" fill="#141628" fillOpacity="0.12" />
        <path d="M18 54L44 36L72 18" strokeLinecap="round" strokeDasharray="3 3" />
      </svg>
    </motion.div>

    {/* Plane 2: Page speed (Speedometer) */}
    <motion.div
      initial={{ opacity: 0, x: -55, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -20 }}
      className="absolute right-[17%] top-[13%] w-[27%] h-[74%] rounded-xl bg-white border border-[#141628] shadow-[0_10px_24px_rgba(20,22,40,0.08)] flex items-center justify-center z-[2]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Page speed</span>
      <svg viewBox="0 0 100 110" className="w-4/5 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <path d="M16 74a34 34 0 1 1 68 0" fill="#fff" strokeWidth="1.5" />
        <path d="M24 74a26 26 0 1 1 52 0" strokeDasharray="3 4" />
        <line x1="50" y1="74" x2="72" y2="48" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="50" cy="74" r="4.5" fill="#141628" />
        <text x="50" y="92" textAnchor="middle" fill="#141628" stroke="none" fontSize="9" fontFamily="monospace">99%</text>
      </svg>
    </motion.div>

    {/* Plane 1: Tests passed */}
    <motion.div
      initial={{ opacity: 0, x: -40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateY: -18 }}
      className="absolute right-[32%] top-[10%] w-[28%] h-[80%] rounded-xl bg-white border border-[#141628] shadow-[0_12px_28px_rgba(20,22,40,0.09)] flex items-center justify-center z-[3]"
    >
      <span className="hidden sm:block absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#4C4D61] whitespace-nowrap">Tests passed</span>
      <svg viewBox="0 0 90 120" className="w-3/4 h-4/5" fill="none" stroke="#141628" strokeWidth="1.2">
        <rect x="12" y="14" width="66" height="92" rx="6" fill="#fff" />
        {[30, 50, 70, 90].map((y) => (
          <g key={y}>
            <circle cx="26" cy={y} r="5" fill="#fff" />
            <path d={`M23.5 ${y}l2 2 3.5-4`} strokeWidth="1.3" strokeLinecap="round" />
            <line x1="36" y1={y} x2="68" y2={y} />
          </g>
        ))}
      </svg>
    </motion.div>

    {/* Foreground Rocket Launch with Concentric Rings & Clouds */}
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-[1%] top-[6%] w-[50%] sm:w-[46%] h-[88%] flex items-center justify-center z-[4]"
    >
      <svg viewBox="0 0 260 250" className="w-full h-full" fill="none" stroke="#141628" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <HalftonePattern id="ht-s5" />
        {/* Launch clouds */}
        <path d="M26 218c-8-14 4-30 22-26 6-14 28-18 42-6 14-10 38-6 44 10 18-6 36 8 28 24Z" fill="#fff" />
        <path d="M32 216c-5-9 3-20 18-17 5-10 22-14 34-4 12-8 32-4 36 8 15-4 28 6 22 15Z" fill="url(#ht-s5)" stroke="none" />
        {/* Concentric rings */}
        <ellipse cx="106" cy="146" rx="56" ry="20" transform="rotate(-18 106 146)" strokeWidth="1.4" fill="none" />
        <ellipse cx="118" cy="112" rx="44" ry="15" transform="rotate(-18 118 112)" strokeWidth="1.4" fill="none" />
        {/* Rocket body */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M138 22c14 24 22 68 18 122l-30 12c-16-46-12-90 12-134Z" fill="#fff" />
          <path d="M126 156l-20 18 12-34M156 144l14 26-26-10" fill="#fff" />
          <circle cx="137" cy="96" r="8" fill="#fff" />
          <path d="M128 164l-8 26 22-18" fill="url(#ht-s5)" />
        </motion.g>
      </svg>
    </motion.div>
  </div>
);

function renderStepArt(num: number) {
  switch (num) {
    case 1:
      return <Step1Art />;
    case 2:
      return <Step2Art />;
    case 3:
      return <Step3Art />;
    case 4:
      return <Step4Art />;
    default:
      return <Step5Art />;
  }
}

/* =====================================================================
   FISHEYE RULER SCRUBBER TICK (dynamic height + darkness near needle!)
   ===================================================================== */
const RulerTick: React.FC<{
  index: number;
  totalTicks: number;
  needlePos: number; // 0..1
}> = ({ index, totalTicks, needlePos }) => {
  const pos = index / Math.max(1, totalTicks - 1);
  const dist = Math.abs(pos - needlePos);
  const isNear = dist < 0.085;
  const isPassed = pos <= needlePos;
  const scaleY = isNear ? 1 + (1 - dist / 0.085) * 0.85 : 1;

  return (
    <span
      className="w-px h-3 rounded-full origin-center transition-colors duration-150"
      style={{
        transform: `scaleY(${scaleY.toFixed(2)})`,
        backgroundColor: isNear
          ? "#141628"
          : isPassed
          ? "rgba(20, 22, 40, 0.45)"
          : "#D8DCE5",
      }}
    />
  );
};

export const ProcessSection: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressValue, setProgressValue] = useState(0);

  // Subtle interactive mouse parallax on the art stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.4 });
  const stageX = useTransform(smx, [-1, 1], [-8, 8]);
  const stageY = useTransform(smy, [-1, 1], [-6, 6]);

  // Smooth scroll progress across the pinned runway (exact video cadence!)
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const clamped = Math.max(0, Math.min(1, v));
    setProgressValue(clamped);
    const idx = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.floor(clamped * STEPS.length))
    );
    setActiveIndex(idx);
  });

  // Keep progress synced when clicking step nodes on mobile or desktop
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setProgressValue(activeIndex / (STEPS.length - 1));
    }
  }, [activeIndex]);

  const selectStep = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, idx));
    setActiveIndex(clamped);
    setProgressValue(clamped / (STEPS.length - 1));

    if (typeof window !== "undefined" && window.innerWidth >= 1024 && wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect();
      const wrapTop = window.scrollY + rect.top;
      const scrollable = Math.max(0, wrapRef.current.offsetHeight - window.innerHeight);
      if (scrollable > 0) {
        const target = (clamped + 0.12) / STEPS.length;
        window.scrollTo({
          top: wrapTop + Math.min(scrollable, scrollable * target),
          behavior: "smooth",
        });
      }
    }
  }, []);

  const handleArtMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const handleArtLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const current = STEPS[activeIndex];
  const TICKS_PER_GAP = 14;
  const TOTAL_TICKS = (STEPS.length - 1) * TICKS_PER_GAP;

  return (
    <div
      id="process"
      ref={wrapRef}
      className="relative w-full bg-white lg:h-[380vh] border-t border-[#E1E2E3]"
    >
      <section
        aria-label="5 steps from the first call to launch"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            selectStep(activeIndex + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            selectStep(activeIndex - 1);
          }
        }}
        className="w-full py-20 sm:py-24 lg:py-0 lg:sticky lg:top-0 lg:min-h-[100svh] flex flex-col justify-center bg-white text-[#141628]"
      >
        <div className="max-w-[1220px] w-full mx-auto px-5 sm:px-8">
          {/* Two-Tone Heading */}
          <h2 className="text-center text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#7D8193] mb-8 sm:mb-10">
            <span className="text-[#141628]">5 steps</span> from the first call to launch
          </h2>

          {/* EXACT VIDEO RULER TIMELINE WITH CONTINUOUS SLIDING NEEDLE + FISHEYE TICKS */}
          <div className="flex justify-center mb-7 sm:mb-9">
            <div
              role="tablist"
              aria-label="Process steps"
              className="relative inline-flex items-center px-2.5 sm:px-3 py-2 rounded-full bg-[#FAFBFD] border border-[#E6E8EE] shadow-[0_6px_22px_rgba(20,22,40,0.05)] max-w-full overflow-x-auto"
            >
              {/* Moving vertical dark needle pill (desktop continuous scrub!) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-1.5 bottom-1.5 w-[5px] rounded-full bg-[#141628] pointer-events-none z-0 opacity-85 transition-opacity"
                style={{
                  left: `calc(16px + ${Math.max(0, Math.min(1, progressValue))} * (100% - 36px))`,
                }}
              />

              <div className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5">
                {STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;
                  const isLast = idx === STEPS.length - 1;

                  return (
                    <React.Fragment key={step.num}>
                      <motion.button
                        layout
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectStep(idx)}
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className={`relative flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141628]/30 ${
                          isActive
                            ? `bg-[#141628] text-white py-1.5 shadow-[0_8px_18px_rgba(20,22,40,0.25)] ${
                                isLast ? "pl-4 pr-1.5" : "pl-1.5 pr-4"
                              }`
                            : isPassed
                            ? "w-7 h-7 bg-[#141628] text-white hover:opacity-90"
                            : "w-7 h-7 bg-white border border-[#DCE0E8] text-[#6B6967] hover:border-[#141628]/40 hover:text-[#141628]"
                        }`}
                      >
                        {isActive && isLast && (
                          <span className="text-[13px] font-medium whitespace-nowrap mr-2">
                            {step.title}
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center justify-center rounded-full text-[11px] font-medium leading-none flex-shrink-0 ${
                            isActive ? "w-6 h-6 bg-white/15 text-white" : "w-full h-full"
                          }`}
                        >
                          {step.num}
                        </span>
                        {isActive && !isLast && (
                          <span className="text-[13px] font-medium whitespace-nowrap ml-2">
                            {step.title}
                          </span>
                        )}
                      </motion.button>

                      {/* Fisheye ruler ticks between step nodes */}
                      {idx < STEPS.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden sm:flex items-center gap-[5px] md:gap-[6px] px-1.5 md:px-2 flex-shrink-0"
                        >
                          {Array.from({ length: TICKS_PER_GAP }).map((_, t) => (
                            <RulerTick
                              key={t}
                              index={idx * TICKS_PER_GAP + t}
                              totalTicks={TOTAL_TICKS}
                              needlePos={progressValue}
                            />
                          ))}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MAIN SPLIT SHOWCASE CARD */}
          <div className="rounded-[28px] bg-[#F8F9FB] border border-[#E9EBF0] shadow-[0_14px_44px_rgba(20,22,40,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[430px] sm:min-h-[480px]">
            {/* Left Copy Column with staggered word-by-word blur reveal */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-10">
              <div className="flex items-center justify-between">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`badge-${current.num}`}
                    initial={{ opacity: 0, scale: 0.78 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.78 }}
                    transition={{ duration: 0.22 }}
                    className="w-10 h-10 rounded-full bg-white border border-[#E6E8EE] shadow-[0_4px_12px_rgba(20,22,40,0.06)] flex items-center justify-center text-sm font-medium text-[#4C4D61]"
                  >
                    {current.num}
                  </motion.span>
                </AnimatePresence>

                <span className="text-[12px] font-mono text-[#7D8193] tracking-wider tabular-nums">
                  0{current.num} / 0{STEPS.length}
                </span>
              </div>

              <div>
                <AnimatePresence mode="wait">
                  <motion.div key={`text-${current.num}`}>
                    <h3 className="text-[22px] sm:text-[26px] font-medium text-[#141628] leading-[1.2] tracking-[-0.015em] mb-3">
                      <WordReveal text={current.title} baseDelay={0} />
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-[#4C4D61] leading-[1.6] max-w-[36ch]">
                      <WordReveal text={current.description} baseDelay={0.08} />
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Interactive Isometric Illustration Stage */}
            <div
              onMouseMove={handleArtMove}
              onMouseLeave={handleArtLeave}
              className="lg:col-span-7 m-2.5 sm:m-4 rounded-[22px] bg-[#E8EAF0] relative overflow-hidden min-h-[300px] sm:min-h-[370px] flex items-center justify-center p-5 sm:p-8 select-none"
            >
              <motion.div
                style={{ x: stageX, y: stageY }}
                className="w-full h-full flex items-center justify-center"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`scene-${current.num}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full flex items-center justify-center"
                  >
                    {renderStepArt(current.num)}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProcessSection;
