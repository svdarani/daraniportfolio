"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  FiCheckSquare,
  FiCode,
  FiEye,
  FiGlobe,
  FiImage,
  FiLayers,
  FiLayout,
  FiMessageSquare,
  FiMonitor,
  FiShield,
  FiSliders,
  FiSmartphone,
  FiTarget,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

interface ProcessStep {
  num: number;
  title: string;
  description: string;
  labels: [string, string, string];
  icon: "briefing" | "strategy" | "prototype" | "build" | "launch";
}

const STEPS: ProcessStep[] = [
  {
    num: 1,
    title: "Meeting & briefing",
    description: "A first call to agree on the goal and what success looks like",
    labels: ["Conversation", "Requirements", "Goal"],
    icon: "briefing",
  },
  {
    num: 2,
    title: "Design strategy",
    description:
      "Before any screens, we map the user journey and agree on the look with a moodboard",
    labels: ["User journey", "Moodboard", "Direction"],
    icon: "strategy",
  },
  {
    num: 3,
    title: "Prototype in code",
    description:
      "Your key flows become a working prototype within days, ready to try on any device and share with your team before anything is final",
    labels: ["UI controls", "Form fields", "Key flows"],
    icon: "prototype",
  },
  {
    num: 4,
    title: "Production build",
    description:
      "The approved prototype becomes the real product, with responsive layouts, accessibility built in and every error handled, ready for real users",
    labels: ["Accessibility", "Error handling", "Responsive"],
    icon: "build",
  },
  {
    num: 5,
    title: "Testing & launch",
    description: "We test every screen and state, then go live",
    labels: ["Tests passed", "Page speed", "Live results"],
    icon: "launch",
  },
];

const TICKS_BETWEEN = 12;

/** Crisp halftone dot header strip matching aboichuk.com line-art style */
const HalftoneDots: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
    style={{
      backgroundImage: "radial-gradient(#141628 0.7px, transparent 0.7px)",
      backgroundSize: "4.5px 4.5px",
      opacity: 0.45,
    }}
  />
);

/** Isometric foreground browser card art per step */
const StepFrontArt: React.FC<{ icon: ProcessStep["icon"] }> = ({ icon }) => {
  if (icon === "briefing") {
    return (
      <div className="flex flex-col h-full">
        <div className="relative h-7 border-b border-[#141628]/80 px-2.5 flex items-center gap-1.5 overflow-hidden">
          <HalftoneDots className="inset-0 absolute opacity-35" />
          <span className="relative w-1.5 h-1.5 rounded-full border border-[#141628] bg-white" />
          <span className="relative w-1.5 h-1.5 rounded-full border border-[#141628] bg-white" />
          <span className="relative w-1.5 h-1.5 rounded-full border border-[#141628] bg-white" />
          <span className="relative ml-2 flex-1 h-2.5 rounded-full border border-[#141628]/70 bg-white/90" />
        </div>
        <div className="flex-1 grid grid-cols-2 divide-x divide-[#141628]/80">
          {/* Left participant */}
          <div className="relative flex flex-col items-center justify-end p-2 overflow-hidden">
            <svg viewBox="0 0 80 90" className="w-full h-full max-w-[92px]" fill="none" stroke="#141628" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M26 36c0-10 7-17 15-17s14 7 14 17c0 6-2 11-5 15" />
              <path d="M31 28c4-3 12-4 17 2" />
              <circle cx="42" cy="36" r="10" fill="#fff" />
              <path d="M40 35h.5M46 35h.5" strokeWidth="2" />
              <path d="M40 40c2 1.5 4 1.5 5 0" />
              <path d="M22 88c2-18 8-28 20-28s18 10 20 28" fill="#fff" />
              <path d="M35 60l7 10 7-10" />
              <path d="M28 70l-6 8m38-12 7-8" />
            </svg>
          </div>
          {/* Right participant */}
          <div className="relative flex flex-col items-center justify-end p-2 overflow-hidden">
            <svg viewBox="0 0 80 90" className="w-full h-full max-w-[92px]" fill="none" stroke="#141628" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M28 31c2-10 10-14 20-12 6 1 9 6 8 13" />
              <circle cx="40" cy="36" r="10.5" fill="#fff" />
              <path d="M36 35h.5M43 35h.5" strokeWidth="2" />
              <path d="M37 40c2 1.5 4.5 1.5 6 0" />
              <path d="M18 88c3-19 10-29 22-29s19 10 22 29" fill="#fff" />
              <path d="M33 59v8m14-8v8m-14 2h14" />
              <path d="M25 68l-6-7" />
            </svg>
          </div>
        </div>
        <div className="relative h-6 border-t border-[#141628]/80 flex items-center justify-center gap-2 overflow-hidden">
          <HalftoneDots className="inset-0 absolute opacity-35" />
          <span className="relative w-3 h-3 rounded-full border border-[#141628] bg-white" />
          <span className="relative w-3 h-3 rounded-full border border-[#141628] bg-white" />
          <span className="relative w-3 h-3 rounded-full border border-[#141628] bg-white" />
        </div>
      </div>
    );
  }

  if (icon === "strategy") {
    return (
      <div className="flex flex-col h-full">
        <div className="relative h-7 border-b border-[#141628]/80 px-2.5 flex items-center justify-between overflow-hidden">
          <HalftoneDots className="inset-0 absolute opacity-30" />
          <span className="relative text-[9px] font-mono tracking-wider text-[#141628]">FLOW MAP</span>
          <span className="relative flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full border border-[#141628] bg-white" />
            <span className="w-1.5 h-1.5 rounded-full border border-[#141628] bg-white" />
          </span>
        </div>
        <div className="flex-1 p-3 grid grid-cols-3 gap-2 items-center relative">
          <div className="col-span-3 flex items-center justify-between gap-1.5">
            {["Discover", "Frame", "Design"].map((step, i) => (
              <React.Fragment key={step}>
                <div className="flex-1 h-11 rounded-lg border border-[#141628] bg-white flex flex-col items-center justify-center gap-0.5">
                  <span className="w-2.5 h-0.5 bg-[#141628]/60 rounded" />
                  <span className="text-[7px] font-mono text-[#141628]">{step}</span>
                </div>
                {i < 2 && <span className="text-[9px] text-[#141628]">→</span>}
              </React.Fragment>
            ))}
          </div>
          <div className="col-span-2 h-14 rounded-lg border border-[#141628]/80 relative overflow-hidden bg-white">
            <HalftoneDots className="inset-0 absolute opacity-20" />
            <div className="relative p-2 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded bg-[#141628]/80" />
              <div className="h-1 w-1/2 rounded bg-[#141628]/40" />
              <div className="h-1 w-2/3 rounded bg-[#141628]/30" />
            </div>
          </div>
          <div className="h-14 rounded-lg border border-[#141628] bg-white flex items-center justify-center">
            <FiImage className="w-5 h-5 text-[#141628] stroke-[1.4]" />
          </div>
        </div>
      </div>
    );
  }

  if (icon === "prototype") {
    return (
      <div className="flex flex-col h-full">
        <div className="relative h-7 border-b border-[#141628]/80 px-2.5 flex items-center gap-1.5 overflow-hidden">
          <HalftoneDots className="inset-0 absolute opacity-35" />
          <FiCode className="relative w-3 h-3 text-[#141628]" />
          <span className="relative text-[9px] font-mono text-[#141628]">prototype.tsx</span>
        </div>
        <div className="flex-1 p-3 grid grid-cols-12 gap-2">
          <div className="col-span-7 rounded-lg border border-[#141628] bg-white p-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="h-2 w-2/3 rounded border border-[#141628]" />
              <div className="h-1.5 w-5/6 rounded bg-[#141628]/20" />
              <div className="h-1.5 w-4/5 rounded bg-[#141628]/20" />
            </div>
            <div className="flex gap-1.5 pt-2">
              <span className="h-4 px-2 rounded-full border border-[#141628] bg-[#141628]" />
              <span className="h-4 px-2 rounded-full border border-[#141628] bg-white" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-2">
            <div className="flex-1 rounded-lg border border-[#141628] bg-white p-1.5 flex items-center justify-center">
              <FiSliders className="w-5 h-5 text-[#141628] stroke-[1.4]" />
            </div>
            <div className="h-8 rounded-lg border border-[#141628]/80 relative overflow-hidden bg-white flex items-center justify-center">
              <HalftoneDots className="inset-0 absolute opacity-25" />
              <span className="relative text-[8px] font-mono text-[#141628]">LIVE UI</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (icon === "build") {
    return (
      <div className="flex flex-col h-full">
        <div className="relative h-7 border-b border-[#141628]/80 px-2.5 flex items-center justify-between overflow-hidden">
          <HalftoneDots className="inset-0 absolute opacity-35" />
          <span className="relative text-[9px] font-mono text-[#141628]">BUILD v1.0</span>
          <span className="relative px-1.5 py-0.5 rounded bg-white border border-[#141628] text-[7px] font-mono text-[#141628]">
            READY
          </span>
        </div>
        <div className="flex-1 p-3 grid grid-cols-12 gap-2 items-stretch">
          <div className="col-span-8 rounded-lg border border-[#141628] bg-white p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-[#141628]/25 pb-1.5">
              <span className="w-10 h-1.5 rounded bg-[#141628]" />
              <FiMonitor className="w-3.5 h-3.5 text-[#141628]" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 flex-1">
              <div className="rounded border border-[#141628]/60 p-1.5">
                <div className="h-1.5 w-3/4 bg-[#141628]/70 rounded mb-1" />
                <div className="h-1 w-full bg-[#141628]/25 rounded" />
              </div>
              <div className="rounded border border-[#141628]/60 p-1.5">
                <div className="h-1.5 w-2/3 bg-[#141628]/70 rounded mb-1" />
                <div className="h-1 w-4/5 bg-[#141628]/25 rounded" />
              </div>
            </div>
          </div>
          <div className="col-span-4 rounded-xl border border-[#141628] bg-white p-1.5 flex flex-col items-center justify-between">
            <span className="w-4 h-0.5 rounded bg-[#141628]/50" />
            <FiSmartphone className="w-6 h-6 text-[#141628] stroke-[1.4]" />
            <span className="text-[7px] font-mono text-[#141628]">100%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="relative h-7 border-b border-[#141628]/80 px-2.5 flex items-center justify-between overflow-hidden">
        <HalftoneDots className="inset-0 absolute opacity-35" />
        <span className="relative text-[9px] font-mono text-[#141628]">PRODUCTION</span>
        <span className="relative inline-flex items-center gap-1 text-[8px] font-mono text-[#141628]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
          LIVE
        </span>
      </div>
      <div className="flex-1 p-3 flex flex-col justify-between gap-2">
        <div className="flex items-end gap-1.5 h-16 px-2 pt-2 border-b border-[#141628]/60">
          {[32, 48, 42, 65, 78, 94].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t border border-b-0 border-[#141628] bg-white relative overflow-hidden"
              style={{ height: `${h}%` }}
            >
              {i >= 4 && <HalftoneDots className="inset-0 absolute opacity-35" />}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[8px] font-mono text-[#141628]">
          <span className="inline-flex items-center gap-1">
            <FiZap className="w-3 h-3" /> 99 Perf
          </span>
          <span className="inline-flex items-center gap-1">
            <FiGlobe className="w-3 h-3" /> Deployed
          </span>
        </div>
      </div>
    </div>
  );
};

/** 3 stacked back isometric layer glyphs per step */
function getLayerIcons(icon: ProcessStep["icon"]): [React.ReactNode, React.ReactNode, React.ReactNode] {
  const cls = "w-7 h-7 sm:w-8 sm:h-8 text-[#141628] stroke-[1.35]";
  switch (icon) {
    case "briefing":
      return [<FiMessageSquare key="a" className={cls} />, <FiCheckSquare key="b" className={cls} />, <FiTarget key="c" className={cls} />];
    case "strategy":
      return [<FiLayers key="a" className={cls} />, <FiImage key="b" className={cls} />, <FiEye key="c" className={cls} />];
    case "prototype":
      return [<FiSliders key="a" className={cls} />, <FiLayout key="b" className={cls} />, <FiCode key="c" className={cls} />];
    case "build":
      return [<FiEye key="a" className={cls} />, <FiShield key="b" className={cls} />, <FiSmartphone key="c" className={cls} />];
    case "launch":
      return [<FiCheckSquare key="a" className={cls} />, <FiZap key="b" className={cls} />, <FiTrendingUp key="c" className={cls} />];
  }
}

export const ProcessSection: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Interactive 3D parallax over the right illustration panel
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 120, damping: 20, mass: 0.4 });
  const frontX = useTransform(smx, [-1, 1], [-8, 8]);
  const frontY = useTransform(smy, [-1, 1], [-6, 6]);
  const l1X = useTransform(smx, [-1, 1], [-4, 4]);
  const l1Y = useTransform(smy, [-1, 1], [-4, 4]);
  const l2X = useTransform(smx, [-1, 1], [3, -3]);
  const l2Y = useTransform(smy, [-1, 1], [2, -2]);
  const l3X = useTransform(smx, [-1, 1], [8, -8]);
  const l3Y = useTransform(smy, [-1, 1], [5, -5]);

  // Scroll-scrubbed progress driving active step on desktop
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (typeof window !== "undefined" && window.innerWidth < 1024) return;
      const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const selectStep = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, idx));
    setActiveIndex(clamped);

    if (typeof window !== "undefined" && window.innerWidth >= 1024 && wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect();
      const wrapTop = window.scrollY + rect.top;
      const scrollable = Math.max(0, wrapRef.current.offsetHeight - window.innerHeight);
      if (scrollable > 0) {
        const targetProgress = (clamped + 0.25) / STEPS.length;
        window.scrollTo({
          top: wrapTop + Math.min(scrollable, scrollable * targetProgress),
          behavior: "smooth",
        });
      }
    }
  }, []);

  const handleArtMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    mx.set(x);
    my.set(y);
  };

  const handleArtLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectStep(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectStep(activeIndex - 1);
    }
  };

  const current = STEPS[activeIndex];
  const layerIcons = getLayerIcons(current.icon);

  return (
    <div
      id="process"
      ref={wrapRef}
      className="relative w-full bg-white lg:h-[260vh] border-t border-[#E1E2E3]"
    >
      <section
        aria-label="5 steps from the first call to launch"
        onKeyDown={handleKeyDown}
        className="w-full py-20 sm:py-24 lg:py-0 lg:sticky lg:top-0 lg:min-h-[100svh] flex flex-col justify-center bg-white text-[#141628]"
      >
        <div className="max-w-[1220px] w-full mx-auto px-5 sm:px-8">
          {/* Two-Tone Heading matching reference screenshot */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#7D8193] mb-9 sm:mb-11"
          >
            <span className="text-[#141628]">5 steps</span> from the first call to launch
          </motion.h2>

          {/* Interactive Ruler Timeline Scrubber Bar */}
          <div className="flex justify-center mb-7 sm:mb-9">
            <div
              role="tablist"
              aria-label="Process steps"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-full bg-[#FAFBFD] border border-[#E6E8EE] shadow-[0_6px_22px_rgba(20,22,40,0.05)] max-w-full overflow-x-auto"
            >
              {STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                return (
                  <React.Fragment key={step.num}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectStep(idx)}
                      className={`relative flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141628]/30 ${
                        isActive
                          ? "bg-[#141628] text-white pl-1.5 pr-4 py-1.5 shadow-[0_6px_16px_rgba(20,22,40,0.22)]"
                          : isPassed
                          ? "w-7 h-7 bg-[#E8EAF0] border border-[#C9CDD8] text-[#141628] hover:bg-[#DDE0E8]"
                          : "w-7 h-7 bg-white border border-[#DCE0E8] text-[#6B6967] hover:border-[#141628]/40 hover:text-[#141628]"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center rounded-full text-[11px] font-medium leading-none flex-shrink-0 ${
                          isActive
                            ? "w-6 h-6 bg-white/15 text-white mr-2"
                            : "w-full h-full"
                        }`}
                      >
                        {step.num}
                      </span>
                      {isActive && (
                        <motion.span
                          layout
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="text-[13px] font-medium whitespace-nowrap overflow-hidden"
                        >
                          {step.title}
                        </motion.span>
                      )}
                    </button>

                    {/* Vertical Hairline Ruler Tick Marks between steps */}
                    {idx < STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden sm:flex items-center gap-[5px] md:gap-[7px] px-1.5 md:px-2 flex-shrink-0"
                      >
                        {Array.from({ length: TICKS_BETWEEN }).map((_, t) => (
                          <span
                            key={t}
                            className={`w-px rounded-full transition-colors duration-300 ${
                              t % 4 === 0 ? "h-3.5" : "h-2.5"
                            } ${
                              idx < activeIndex
                                ? "bg-[#141628]/55"
                                : idx === activeIndex && t < 3
                                ? "bg-[#141628]/45"
                                : "bg-[#D8DCE5]"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Main Split Showcase Card */}
          <div className="rounded-[28px] bg-[#F8F9FB] border border-[#E9EBF0] shadow-[0_14px_44px_rgba(20,22,40,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[420px] sm:min-h-[470px]">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-10">
              <div className="flex items-center justify-between">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`num-${current.num}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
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
                  <motion.div
                    key={`copy-${current.num}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-[22px] sm:text-[26px] font-medium text-[#141628] leading-[1.2] tracking-[-0.015em] mb-3">
                      {current.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-[#4C4D61] leading-[1.6] max-w-[36ch]">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Interactive Isometric Line-Art Panel */}
            <div
              onMouseMove={handleArtMove}
              onMouseLeave={handleArtLeave}
              className="lg:col-span-7 m-2.5 sm:m-4 rounded-[22px] bg-[#E8EAF0] relative overflow-hidden min-h-[290px] sm:min-h-[360px] flex items-center justify-center p-5 sm:p-8 select-none"
            >
              {/* Dashed Horizon & Perspective Guide Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 380"
                fill="none"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <line x1="0" y1="190" x2="600" y2="190" stroke="#141628" strokeOpacity="0.32" strokeWidth="1" />
                <polygon
                  points="20,190 120,95 520,120 580,190 520,265 120,285"
                  stroke="#141628"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              </svg>

              {/* Stacked Interactive Isometric Layer Composition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`art-${current.num}`}
                  initial={{ opacity: 0, x: 24, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.96 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-[560px] h-[250px] sm:h-[290px]"
                  style={{ perspective: "1100px" }}
                >
                  {/* Floating Mono Labels above the 3 right planes */}
                  <div className="hidden sm:flex items-center justify-end gap-5 pr-4 absolute -top-2 right-0 left-[46%] text-[10px] md:text-[11px] font-mono text-[#4C4D61] tracking-[0.02em] z-20 pointer-events-none">
                    <span className="truncate">{current.labels[0]}</span>
                    <span className="truncate">{current.labels[1]}</span>
                    <span className="truncate">{current.labels[2]}</span>
                  </div>

                  {/* Plane 3 (deepest right) */}
                  <motion.div
                    style={{ x: l3X, y: l3Y, rotateY: -22 }}
                    className="absolute right-[2%] top-[18%] w-[28%] h-[68%] rounded-xl bg-white border border-[#141628]/80 shadow-[0_8px_22px_rgba(20,22,40,0.08)] flex flex-col items-center justify-center p-2 z-[1]"
                  >
                    <HalftoneDots className="inset-x-0 top-0 h-5 absolute rounded-t-xl opacity-25" />
                    <div className="relative flex flex-col items-center gap-2">
                      {layerIcons[2]}
                      <span className="text-[9px] font-mono text-[#4C4D61] text-center sm:hidden">
                        {current.labels[2]}
                      </span>
                    </div>
                  </motion.div>

                  {/* Plane 2 (middle right) */}
                  <motion.div
                    style={{ x: l2X, y: l2Y, rotateY: -20 }}
                    className="absolute right-[16%] top-[14%] w-[29%] h-[74%] rounded-xl bg-white border border-[#141628]/85 shadow-[0_10px_26px_rgba(20,22,40,0.09)] flex flex-col items-center justify-center p-2 z-[2]"
                  >
                    <HalftoneDots className="inset-x-0 top-0 h-5 absolute rounded-t-xl opacity-30" />
                    <div className="relative flex flex-col items-center gap-2">
                      {layerIcons[1]}
                      <div className="space-y-1 w-10 sm:w-12 mt-1">
                        <div className="h-1 w-full rounded bg-[#141628]/25" />
                        <div className="h-1 w-3/4 rounded bg-[#141628]/20" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Plane 1 (front-most right card) */}
                  <motion.div
                    style={{ x: l1X, y: l1Y, rotateY: -18 }}
                    className="absolute right-[31%] top-[11%] w-[30%] h-[79%] rounded-xl bg-white border border-[#141628] shadow-[0_12px_30px_rgba(20,22,40,0.1)] flex flex-col items-center justify-center p-2 z-[3]"
                  >
                    <HalftoneDots className="inset-x-0 top-0 h-5 absolute rounded-t-xl opacity-30" />
                    <div className="relative flex flex-col items-center gap-2">
                      {layerIcons[0]}
                      <div className="space-y-1 w-10 sm:w-12 mt-1">
                        <div className="h-1 w-full rounded bg-[#141628]/35" />
                        <div className="h-1 w-2/3 rounded bg-[#141628]/25" />
                      </div>
                    </div>
                  </motion.div>

                  {/* Main Foreground Browser/Frame Card (left) */}
                  <motion.div
                    style={{ x: frontX, y: frontY, rotateY: -11 }}
                    className="absolute left-[1%] top-[9%] w-[52%] sm:w-[49%] h-[82%] rounded-xl bg-white border border-[#141628] shadow-[0_16px_38px_rgba(20,22,40,0.12)] overflow-hidden z-[4]"
                  >
                    <StepFrontArt icon={current.icon} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProcessSection;
