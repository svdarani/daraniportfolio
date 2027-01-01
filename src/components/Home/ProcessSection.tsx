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
import {
  Scene1Vector,
  Scene2Vector,
  Scene3Vector,
  Scene4Vector,
  Scene5Vector,
} from "./ProcessVectors";

interface ProcessStep {
  num: number;
  title: string;
  description: string;
}

const STEPS: ProcessStep[] = [
  {
    num: 1,
    title: "Meeting & briefing",
    description: "A first call to agree on the goal and what success looks like",
  },
  {
    num: 2,
    title: "Design strategy",
    description:
      "Before any screens, we map the user journey and agree on the look with a moodboard",
  },
  {
    num: 3,
    title: "Prototype in code",
    description:
      "Your key flows become a working prototype within days, ready to try on any device and share with your team before anything is final",
  },
  {
    num: 4,
    title: "Production build",
    description:
      "The approved prototype becomes the real product, with responsive layouts, accessibility built in and every error handled, ready for real users",
  },
  {
    num: 5,
    title: "Testing & launch",
    description: "We test every screen and state, then go live",
  },
];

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

function renderStepArt(num: number) {
  switch (num) {
    case 1:
      return <Scene1Vector />;
    case 2:
      return <Scene2Vector />;
    case 3:
      return <Scene3Vector />;
    case 4:
      return <Scene4Vector />;
    default:
      return <Scene5Vector />;
  }
}

/** Dynamic fisheye ruler tick stretching near the sliding needle */
const RulerTick: React.FC<{
  index: number;
  totalTicks: number;
  needlePos: number;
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

  // Subtle mouse parallax across the SVG motion-graphics stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.4 });
  const stageX = useTransform(smx, [-1, 1], [-8, 8]);
  const stageY = useTransform(smy, [-1, 1], [-6, 6]);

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
          <h2 className="text-center text-[clamp(28px,1.5vw+22px,40px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#7D8193] mb-8 sm:mb-10">
            <span className="text-[#141628]">5 steps</span> from the first call to launch
          </h2>

          {/* RULER TIMELINE WITH CONTINUOUS SLIDING NEEDLE + FISHEYE TICKS */}
          <div className="flex justify-center mb-7 sm:mb-9">
            <div
              role="tablist"
              aria-label="Process steps"
              className="relative inline-flex items-center px-2.5 sm:px-3 py-2 rounded-full bg-[#FAFBFD] border border-[#E6E8EE] shadow-[0_6px_22px_rgba(20,22,40,0.05)] max-w-full overflow-x-auto"
            >
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-1.5 bottom-1.5 w-[5px] rounded-full bg-[#141628] pointer-events-none z-0 opacity-85"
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

            {/* Right Precision SVG Motion-Graphics Stage */}
            <div
              onMouseMove={handleArtMove}
              onMouseLeave={handleArtLeave}
              className="lg:col-span-7 m-2.5 sm:m-4 rounded-[22px] bg-[#E8EAF0] relative overflow-hidden min-h-[300px] sm:min-h-[380px] flex items-center justify-center p-2 sm:p-4 select-none"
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
                    transition={{ duration: 0.22 }}
                    className="w-full h-full flex items-center justify-center"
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
