"use client";

import React from "react";
import { motion } from "framer-motion";

const INK = "#141628";
const DRAW_EASE = [0.22, 1, 0.36, 1] as const;

/** Helper for crisp animated ink strokes */
const InkPath: React.FC<{
  d: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  strokeDasharray?: string;
  fill?: string;
  opacity?: number;
  strokeLinecap?: "round" | "butt" | "square";
  strokeLinejoin?: "round" | "miter" | "bevel";
}> = ({
  d,
  delay = 0.15,
  duration = 0.55,
  strokeWidth = 1.15,
  strokeDasharray,
  fill = "none",
  opacity = 1,
  strokeLinecap = "round",
  strokeLinejoin = "round",
}) => (
  <motion.path
    d={d}
    fill={fill}
    stroke={INK}
    strokeOpacity={opacity}
    strokeWidth={strokeWidth}
    strokeLinecap={strokeLinecap}
    strokeLinejoin={strokeLinejoin}
    strokeDasharray={strokeDasharray}
    initial={strokeDasharray ? { opacity: 0 } : { pathLength: 0, opacity: 0.2 }}
    animate={strokeDasharray ? { opacity } : { pathLength: 1, opacity }}
    transition={{ duration, delay, ease: DRAW_EASE }}
  />
);

/** Reusable halftone dot patterns scoped per SVG */
const HalftoneDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <pattern id={`${id}-ht`} width="3.8" height="3.8" patternUnits="userSpaceOnUse">
      <circle cx="1.9" cy="1.9" r="0.68" fill={INK} fillOpacity="0.46" />
    </pattern>
    <pattern id={`${id}-ht-light`} width="4.4" height="4.4" patternUnits="userSpaceOnUse">
      <circle cx="2.2" cy="2.2" r="0.58" fill={INK} fillOpacity="0.28" />
    </pattern>
  </defs>
);

/** Horizon line + converging dashed perspective fan */
const HorizonFan: React.FC<{
  poly: string;
  y?: number;
  delay?: number;
}> = ({ poly, y = 176, delay = 0 }) => (
  <g pointerEvents="none">
    <motion.line
      x1="8"
      y1={y}
      x2="632"
      y2={y}
      stroke={INK}
      strokeOpacity="0.45"
      strokeWidth="0.9"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.45 }}
      transition={{ duration: 0.55, delay, ease: DRAW_EASE }}
    />
    <motion.polygon
      points={poly}
      fill="none"
      stroke={INK}
      strokeOpacity="0.34"
      strokeWidth="0.95"
      strokeDasharray="2.5 3.5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: delay + 0.12 }}
    />
  </g>
);

/* =====================================================================
   SCENE 1 — Video Call Browser + Conversation / Requirements / Goal
   ===================================================================== */
export const Scene1Vector: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-full max-w-[600px]" aria-hidden="true">
    <HalftoneDefs id="sc1" />
    <HorizonFan poly="14,176 74,90 564,108 626,176 564,244 74,262" y={176} />

    {/* --- PLANE 3: GOAL (Target Bullseye) --- */}
    <motion.g
      initial={{ opacity: 0, x: -55 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.42, ease: DRAW_EASE }}
    >
      <motion.text
        x="526"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.68 }}
      >
        Goal
      </motion.text>
      <polygon
        points="474,108 564,114 564,238 474,244"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1"
      />
      <g transform="translate(520,176) scale(0.84,1)">
        <circle cx="0" cy="0" r="44" fill="url(#sc1-ht)" stroke={INK} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="33" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="23" fill="url(#sc1-ht)" stroke={INK} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="4.5" fill="url(#sc1-ht)" stroke={INK} strokeWidth="0.9" />
        <circle cx="0" cy="0" r="1.4" fill={INK} />
      </g>
    </motion.g>

    {/* --- PLANE 2: REQUIREMENTS (Checklist) --- */}
    <motion.g
      initial={{ opacity: 0, x: -45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.28, ease: DRAW_EASE }}
    >
      <motion.text
        x="442"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.54 }}
      >
        Requirements
      </motion.text>
      <polygon
        points="388,103 494,110 494,244 388,251"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1"
      />
      {/* Clipboard */}
      <g transform="skewY(3.4) translate(0,-27)">
        <rect x="404" y="138" width="70" height="92" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
        <rect x="424" y="131" width="30" height="12" rx="3" fill="url(#sc1-ht)" stroke={INK} strokeWidth="0.95" />
        {[158, 176, 194, 212].map((y, idx) => (
          <g key={y}>
            <rect x="413" y={y} width="9" height="9" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
            {idx < 2 && (
              <InkPath
                d={`M415 ${y + 4.5} l2.5 2.6 l4.5 -5.4`}
                delay={0.55 + idx * 0.12}
                duration={0.28}
                strokeWidth={1.15}
              />
            )}
            <line x1="427" y1={y + 4.5} x2={idx % 2 === 0 ? "464" : "456"} y2={y + 4.5} stroke={INK} strokeWidth="0.95" />
          </g>
        ))}
      </g>
    </motion.g>

    {/* --- PLANE 1: CONVERSATION (Speech Bubbles) --- */}
    <motion.g
      initial={{ opacity: 0, x: -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.16, ease: DRAW_EASE }}
    >
      <motion.text
        x="352"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.4 }}
      >
        Conversation
      </motion.text>
      <polygon
        points="292,98 416,105 416,249 292,256"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1"
      />
      <g transform="skewY(3.2) translate(0,-20)">
        <InkPath
          d="M312 146 h50 a4 4 0 0 1 4 4 v22 a4 4 0 0 1 -4 4 h-36 l-9 8 v-8 h-5 a4 4 0 0 1 -4 -4 v-22 a4 4 0 0 1 4 -4 Z"
          fill="#FFFFFF"
          delay={0.34}
        />
        <line x1="319" y1="158" x2="357" y2="158" stroke={INK} strokeWidth="0.9" />
        <line x1="319" y1="166" x2="349" y2="166" stroke={INK} strokeWidth="0.9" />
        <InkPath
          d="M342 184 h48 a4 4 0 0 1 4 4 v20 a4 4 0 0 1 -4 4 h-5 v8 l-9 -8 h-34 a4 4 0 0 1 -4 -4 v-20 a4 4 0 0 1 4 -4 Z"
          fill="#FFFFFF"
          delay={0.46}
        />
        <line x1="349" y1="195" x2="385" y2="195" stroke={INK} strokeWidth="0.9" />
        <line x1="349" y1="203" x2="375" y2="203" stroke={INK} strokeWidth="0.9" />
      </g>
    </motion.g>

    {/* --- FOREGROUND VIDEO-CALL BROWSER WINDOW --- */}
    <motion.g
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.42, ease: DRAW_EASE }}
    >
      {/* Perspective outer plate */}
      <polygon
        points="74,90 278,100 278,252 74,262"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.05"
      />
      <g clipPath="url(#sc1-clip)">
        <defs>
          <clipPath id="sc1-clip">
            <polygon points="74,90 278,100 278,252 74,262" />
          </clipPath>
        </defs>
        {/* Top halftone browser chrome */}
        <polygon points="74,90 278,100 278,120 74,114" fill="url(#sc1-ht)" />
        <line x1="74" y1="114" x2="278" y2="120" stroke={INK} strokeWidth="0.95" />
        {/* Window dots + URL bar */}
        <circle cx="84" cy="100" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="0.85" />
        <circle cx="92" cy="100.4" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="0.85" />
        <circle cx="100" cy="100.8" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="0.85" />
        <polygon points="108,106 266,110 266,116 108,112" fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
        {/* Split panel inner border + center divider */}
        <polygon points="82,120 270,126 270,226 82,232" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
        <line x1="176" y1="123" x2="176" y2="229" stroke={INK} strokeWidth="0.9" />

        {/* Left participant (woman gesturing) */}
        <g>
          <InkPath
            d="M111 169 C110 152, 118 140, 130 141 C141 142, 147 154, 146 171 C146 181, 150 187, 152 192 C146 196, 140 193, 137 190"
            delay={0.22}
          />
          <InkPath
            d="M119 152 C125 147, 136 149, 140 158 C141 165, 138 175, 132 177 C124 179, 117 171, 118 161 Z"
            fill="#FFFFFF"
            delay={0.26}
          />
          <circle cx="129" cy="160" r="1.2" fill={INK} />
          <circle cx="136" cy="160" r="1.2" fill={INK} />
          <InkPath d="M130 168 c2.2 1.6 4.5 1.4 6 0" delay={0.34} strokeWidth={0.95} />
          <InkPath
            d="M94 231 C96 206, 108 190, 128 191 C142 192, 152 204, 156 229"
            fill="#FFFFFF"
            delay={0.3}
          />
          <InkPath d="M123 190 l1 12 l12 -11" delay={0.36} strokeWidth={0.95} />
          {/* Raised gesturing hand */}
          <InkPath d="M148 205 l14 -14 l6 -1 l-4 7 l6 -2 l-4 8 l-12 6" delay={0.42} strokeWidth={0.95} />
        </g>

        {/* Right participant (bearded man gesturing) */}
        <g>
          <InkPath
            d="M210 152 C210 137, 224 130, 238 135 C247 139, 250 150, 246 161"
            delay={0.24}
          />
          <InkPath
            d="M212 150 C215 144, 234 142, 242 151 C244 162, 240 176, 228 179 C217 180, 210 167, 212 150 Z"
            fill="#FFFFFF"
            delay={0.28}
          />
          {/* Subtle beard outline */}
          <InkPath d="M213 163 C215 174, 222 178, 230 178 C236 177, 241 172, 242 164" delay={0.36} strokeWidth={0.9} />
          <circle cx="223" cy="158" r="1.2" fill={INK} />
          <circle cx="232" cy="158" r="1.2" fill={INK} />
          <InkPath d="M224 168 c2.5 1.4 5 1.4 7 0" delay={0.38} strokeWidth={0.95} />
          <InkPath
            d="M192 228 C196 198, 210 186, 229 187 C248 188, 260 202, 264 226"
            fill="#FFFFFF"
            delay={0.32}
          />
          <InkPath d="M220 186 v12 l9 -4 l9 4 v-11" delay={0.4} strokeWidth={0.95} />
          {/* Raised hand left */}
          <InkPath d="M196 204 l-10 -15 l-1 -8 l5 3 l1 5 l4 -2 l2 7 l4 8" delay={0.44} strokeWidth={0.95} />
        </g>

        {/* Bottom halftone control bar */}
        <polygon points="74,238 278,232 278,252 74,262" fill="url(#sc1-ht)" />
        <line x1="74" y1="238" x2="278" y2="232" stroke={INK} strokeWidth="0.95" />
        <circle cx="160" cy="247" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
        <circle cx="176" cy="246.5" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
        <circle cx="192" cy="246" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      </g>
    </motion.g>
  </svg>
);

/* =====================================================================
   SCENE 2 — Whiteboard + Designer Figure + User journey / Moodboard / Direction
   ===================================================================== */
export const Scene2Vector: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-full max-w-[600px]" aria-hidden="true">
    <HalftoneDefs id="sc2" />
    <HorizonFan poly="14,176 74,90 564,108 626,176 564,244 74,262" y={176} />

    {/* PLANE 3: DIRECTION (Compass) */}
    <motion.g
      initial={{ opacity: 0, x: -55 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.42, ease: DRAW_EASE }}
    >
      <motion.text
        x="526"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.68 }}
      >
        Direction
      </motion.text>
      <polygon points="474,108 564,114 564,238 474,244" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="translate(520,176) scale(0.86,1)">
        <circle cx="0" cy="0" r="38" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
        <circle cx="0" cy="0" r="32" fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="1.5 3.5" />
        <InkPath d="M0 -24 L7 0 L0 24 L-7 0 Z" fill="#FFFFFF" delay={0.6} />
        <path d="M0 -24 L7 0 L0 0 Z" fill={INK} fillOpacity="0.18" />
        <circle cx="0" cy="0" r="2.6" fill={INK} />
      </g>
    </motion.g>

    {/* PLANE 2: MOODBOARD */}
    <motion.g
      initial={{ opacity: 0, x: -45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.28, ease: DRAW_EASE }}
    >
      <motion.text
        x="442"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.54 }}
      >
        Moodboard
      </motion.text>
      <polygon points="388,103 494,110 494,244 388,251" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(3.4) translate(0,-27)">
        <rect x="401" y="138" width="44" height="52" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
        <InkPath d="M401 138 L445 190 M445 138 L401 190" delay={0.5} strokeWidth={0.85} />
        <rect x="451" y="138" width="28" height="24" rx="3" fill="url(#sc2-ht-light)" stroke={INK} strokeWidth="0.9" />
        <rect x="451" y="166" width="28" height="24" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <path d="M451 166 L479 190" stroke={INK} strokeWidth="0.75" />
        {/* Swatches & shape row */}
        <circle cx="408" cy="204" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <circle cx="422" cy="204" r="5" fill="url(#sc2-ht)" stroke={INK} strokeWidth="0.9" />
        <rect x="432" y="199" width="10" height="10" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <rect x="446" y="199" width="10" height="10" rx="2" fill="url(#sc2-ht-light)" stroke={INK} strokeWidth="0.9" />
        <polygon points="468,199 474,209 462,209" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <line x1="402" y1="220" x2="476" y2="220" stroke={INK} strokeWidth="0.9" />
      </g>
    </motion.g>

    {/* PLANE 1: USER JOURNEY */}
    <motion.g
      initial={{ opacity: 0, x: -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.16, ease: DRAW_EASE }}
    >
      <motion.text
        x="352"
        y="88"
        textAnchor="middle"
        fill="#4C4D61"
        fontSize="11.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.4 }}
      >
        User journey
      </motion.text>
      <polygon points="292,98 416,105 416,249 292,256" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(3.2) translate(0,-20)">
        {/* Persona pill */}
        <rect x="307" y="130" width="90" height="28" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
        <circle cx="322" cy="144" r="7" fill="url(#sc2-ht-light)" stroke={INK} strokeWidth="0.9" />
        <line x1="335" y1="140" x2="384" y2="140" stroke={INK} strokeWidth="1" />
        <line x1="335" y1="148" x2="368" y2="148" stroke={INK} strokeWidth="0.8" />
        {/* 3 mini screens with arrows */}
        {[307, 340, 373].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="168" width="24" height="36" rx="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
            <line x1={x + 4} y1="176" x2={x + 20} y2="176" stroke={INK} strokeWidth="0.8" />
            <rect x={x + 4} y="182" width="16" height="10" rx="1.5" fill="url(#sc2-ht-light)" stroke={INK} strokeWidth="0.7" />
            {idx === 2 && (
              <path d={`M${x + 8} 187 l3 3 l5 -6`} fill="none" stroke={INK} strokeWidth="1" />
            )}
            {idx < 2 && <line x1={x + 25} y1="186" x2={x + 32} y2="186" stroke={INK} strokeWidth="0.9" />}
          </g>
        ))}
        {/* Smooth curve below */}
        <InkPath
          d="M308 226 C324 212, 342 232, 360 220 C376 210, 386 218, 397 212"
          delay={0.44}
          strokeWidth={1.1}
        />
      </g>
    </motion.g>

    {/* FOREGROUND WHITEBOARD + DESIGNER STANDING */}
    <motion.g
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.42, ease: DRAW_EASE }}
    >
      {/* Metal stand legs */}
      <line x1="94" y1="242" x2="94" y2="274" stroke={INK} strokeWidth="1.2" />
      <line x1="258" y1="234" x2="258" y2="266" stroke={INK} strokeWidth="1.2" />
      {/* Board plate */}
      <polygon points="74,98 268,108 268,236 74,248" fill="#FFFFFF" stroke={INK} strokeWidth="1.05" />
      <g clipPath="url(#sc2-clip)">
        <defs>
          <clipPath id="sc2-clip">
            <polygon points="74,98 268,108 268,236 74,248" />
          </clipPath>
        </defs>
        {/* Bottom halftone tray */}
        <polygon points="74,224 268,214 268,236 74,248" fill="url(#sc2-ht)" />
        <line x1="74" y1="224" x2="268" y2="214" stroke={INK} strokeWidth="0.9" />
      </g>
      {/* Sticky notes top & bottom */}
      <g>
        {[88, 108, 128, 148, 168].map((x, idx) => (
          <rect
            key={`st-${x}`}
            x={x}
            y={114 + idx * 0.8}
            width="13"
            height="14"
            rx="1.5"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="0.85"
          />
        ))}
        {[90, 114, 138, 162].map((x, idx) => (
          <rect
            key={`sb-${x}`}
            x={x}
            y={202 - idx * 0.6}
            width="14"
            height="14"
            rx="1.5"
            fill={idx === 1 ? "url(#sc2-ht-light)" : "#FFFFFF"}
            stroke={INK}
            strokeWidth="0.85"
          />
        ))}
      </g>
      {/* Rising zig-zag graph */}
      <InkPath
        d="M96 190 L122 158 L142 174 L164 146 L186 156 L208 138"
        delay={0.28}
        strokeWidth={1.25}
      />
      {[
        [96, 190],
        [122, 158],
        [142, 174],
        [164, 146],
        [186, 156],
        [208, 138],
      ].map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="3"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: 0.3 + i * 0.06 }}
        />
      ))}

      {/* Detailed Designer Figure holding sticky note/tablet */}
      <g>
        <InkPath d="M222 152 l-12 -10 l6 -7 l12 9 Z" fill="#FFFFFF" delay={0.34} />
        <InkPath d="M236 146 c2-10 10-12 16-8 c5 4 5 11 2 18" delay={0.32} />
        <circle cx="243" cy="148" r="8.5" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
        <InkPath
          d="M228 214 c0-22 6-38 18-38 c12 0 18 16 18 38 l-1 16 h-34 Z"
          fill="#FFFFFF"
          delay={0.34}
        />
        {/* Left arm holding note */}
        <InkPath d="M232 178 l-14 -14 l-4 -10" delay={0.4} />
        {/* Pants & shoes */}
        <InkPath d="M231 230 l-2 46 h10 l4 -34 l4 34 h10 l-1 -46" fill="#FFFFFF" delay={0.38} />
        <InkPath d="M228 276 l-8 6 h17 v-6 Z M248 276 h11 l2 6 h-13 Z" fill="#FFFFFF" delay={0.42} />
      </g>
    </motion.g>
  </svg>
);

/* =====================================================================
   SCENE 3 — HORIZONTAL EXPLODED ISOMETRIC STACK (EXACT VIDEO 00:16!)
   ===================================================================== */
export const Scene3Vector: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-full max-w-[600px]" aria-hidden="true">
    <HalftoneDefs id="sc3" />
    {/* Right horizon rays */}
    <motion.line
      x1="28"
      y1="168"
      x2="626"
      y2="168"
      stroke={INK}
      strokeOpacity="0.32"
      strokeWidth="0.9"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5 }}
    />
    <motion.polygon
      points="126,90 546,168 382,306 106,226"
      fill="none"
      stroke={INK}
      strokeOpacity="0.28"
      strokeWidth="0.9"
      strokeDasharray="2.5 3.5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    />

    {/* Left floating mono labels */}
    <motion.text x="72" y="88" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>Key flows</motion.text>
    <motion.text x="64" y="146" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>Form fields</motion.text>
    <motion.text x="62" y="198" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>UI controls</motion.text>

    {/* BASE TABLET CHASSIS */}
    <motion.g
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: DRAW_EASE }}
    >
      {/* Thick halftone side bevel */}
      <polygon points="122,226 392,312 528,236 528,247 392,324 122,238" fill="url(#sc3-ht)" stroke={INK} strokeWidth="0.95" />
      {/* Top glass plane */}
      <polygon points="122,226 258,150 528,236 392,312" fill="#FFFFFF" stroke={INK} strokeWidth="1.05" />
      {/* 3 recessed layout tiles */}
      <polygon points="164,226 244,182 308,202 228,246" fill="#F4F6FA" stroke={INK} strokeWidth="0.9" />
      <polygon points="246,252 326,208 394,230 314,274" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
      <polygon points="332,279 412,235 480,257 400,301" fill="#F4F6FA" stroke={INK} strokeWidth="0.9" />
      <ellipse cx="406" cy="268" rx="16" ry="9" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
      <ellipse cx="406" cy="268" rx="6" ry="3.5" fill="url(#sc3-ht)" stroke={INK} strokeWidth="0.8" />
    </motion.g>

    {/* LAYER 1: UI CONTROLS */}
    <motion.g
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.16, ease: DRAW_EASE }}
    >
      <polygon points="124,186 258,112 530,196 396,270" fill="#FFFFFF" fillOpacity="0.97" stroke={INK} strokeWidth="1" />
      {/* Radios */}
      <ellipse cx="182" cy="184" rx="10" ry="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      <ellipse cx="206" cy="192" rx="10" ry="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      {/* Pill buttons & halftone bar */}
      <polygon points="222,188 264,166 286,173 244,195" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      <polygon points="256,199 318,167 346,176 284,208" fill="url(#sc3-ht)" stroke={INK} strokeWidth="0.95" />
      {/* Toggle pill */}
      <polygon points="318,218 372,190 402,200 348,228" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      <ellipse cx="364" cy="212" rx="11" ry="6" fill={INK} fillOpacity="0.16" stroke={INK} strokeWidth="0.95" />
      <polygon points="384,240 434,214 462,223 412,249" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      <ellipse cx="436" cy="228" rx="9" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
    </motion.g>

    {/* LAYER 2: FORM FIELDS */}
    <motion.g
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.3, ease: DRAW_EASE }}
    >
      <polygon points="124,136 258,64 530,146 396,218" fill="#FFFFFF" fillOpacity="0.97" stroke={INK} strokeWidth="1" />
      {/* 3 isometric input bars */}
      {[0, 1, 2].map((i) => {
        const dx = i * 30;
        const dy = i * -16;
        return (
          <g key={i} transform={`translate(${dx},${dy})`}>
            <polygon
              points="182,148 206,136 394,192 370,204"
              fill={i === 1 ? "url(#sc3-ht-light)" : "#FFFFFF"}
              stroke={INK}
              strokeWidth="0.95"
            />
            <line x1="202" y1="147" x2="256" y2="163" stroke={INK} strokeWidth="0.85" />
            <path d="M372 192 l4 3 l6 -3" fill="none" stroke={INK} strokeWidth="0.9" />
          </g>
        );
      })}
    </motion.g>

    {/* LAYER 3: KEY FLOWS (Top floating glass plane) */}
    <motion.g
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.44, ease: DRAW_EASE }}
    >
      <polygon points="124,84 258,14 530,94 396,164" fill="#FFFFFF" fillOpacity="0.98" stroke={INK} strokeWidth="1.05" />
      {/* 3 miniature screen flow cards */}
      {[
        { x: 204, y: 68, h: true },
        { x: 280, y: 90, h: false },
        { x: 356, y: 112, h: false, check: true },
      ].map((c, idx) => (
        <g key={idx}>
          <polygon
            points={`${c.x},${c.y} ${c.x + 56},${c.y - 28} ${c.x + 98},${c.y - 16} ${c.x + 42},${c.y + 12}`}
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="0.95"
          />
          {c.h && (
            <line x1={c.x + 12} y1={c.y - 2} x2={c.x + 62} y2={c.y - 22} stroke={INK} strokeWidth="0.8" />
          )}
          {c.check && (
            <path
              d={`M${c.x + 36} ${c.y - 8} l8 6 l16 -12`}
              fill="none"
              stroke={INK}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          )}
          {idx < 2 && (
            <line
              x1={c.x + 68}
              y1={c.y - 10}
              x2={c.x + 88}
              y2={c.y - 4}
              stroke={INK}
              strokeWidth="0.95"
            />
          )}
        </g>
      ))}
    </motion.g>
  </svg>
);

/* =====================================================================
   SCENE 4 — REVERSED: Laptop Code (Right) + Accessibility / Error / Responsive (Left)
   ===================================================================== */
export const Scene4Vector: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-full max-w-[600px]" aria-hidden="true">
    <HalftoneDefs id="sc4" />
    <HorizonFan poly="14,176 76,108 566,90 626,176 566,262 76,244" y={176} />

    {/* PLANE 3 (far left): RESPONSIVE PHONE */}
    <motion.g
      initial={{ opacity: 0, x: 55 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.4, ease: DRAW_EASE }}
    >
      <motion.text x="90" y="96" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>Responsive</motion.text>
      <polygon points="56,112 108,104 108,242 56,232" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <rect x="64" y="122" width="36" height="96" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" transform="skewY(-8) translate(0,12)" />
      <g transform="skewY(-8) translate(0,12)">
        <line x1="76" y1="127" x2="88" y2="127" stroke={INK} strokeWidth="1.2" />
        <rect x="69" y="135" width="26" height="32" rx="2" fill="url(#sc4-ht-light)" stroke={INK} strokeWidth="0.8" />
        <path d="M69 135 L95 167 M95 135 L69 167" stroke={INK} strokeWidth="0.7" />
        <rect x="69" y="173" width="26" height="16" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
        <rect x="69" y="195" width="26" height="16" rx="2" fill="url(#sc4-ht-light)" stroke={INK} strokeWidth="0.8" />
      </g>
    </motion.g>

    {/* PLANE 2 (mid left): ERROR HANDLING */}
    <motion.g
      initial={{ opacity: 0, x: 45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.26, ease: DRAW_EASE }}
    >
      <motion.text x="172" y="102" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.52 }}>Error handling</motion.text>
      <polygon points="118,116 226,124 226,236 118,228" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(4) translate(0,-14)">
        <rect x="118" y="128" width="108" height="14" fill="url(#sc4-ht)" stroke={INK} strokeWidth="0.9" />
        {[128, 162, 196].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="150" width="26" height="70" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
            {idx === 0 && <path d={`M${x + 13} 166 a6 6 0 1 1 -5 3`} fill="none" stroke={INK} strokeWidth="1.2" />}
            {idx === 1 && <polygon points={`${x + 13},160 ${x + 21},174 ${x + 5},174`} fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />}
            {idx === 2 && <circle cx={x + 13} cy="167" r="6.5" fill="url(#sc4-ht-light)" stroke={INK} strokeWidth="0.9" />}
            <line x1={x + 4} y1="186" x2={x + 22} y2="186" stroke={INK} strokeWidth="0.8" />
            <rect x={x + 5} y="196" width="16" height="12" rx="6" fill="none" stroke={INK} strokeWidth="0.85" />
          </g>
        ))}
      </g>
    </motion.g>

    {/* PLANE 1 (inner left): ACCESSIBILITY */}
    <motion.g
      initial={{ opacity: 0, x: 35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.14, ease: DRAW_EASE }}
    >
      <motion.text x="274" y="114" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }}>Accessibility</motion.text>
      <polygon points="234,126 322,134 322,238 234,230" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(5) translate(0,-24)">
        {/* Contrast pill */}
        <rect x="244" y="140" width="38" height="12" rx="6" fill="url(#sc4-ht)" stroke={INK} strokeWidth="0.9" />
        <rect x="288" y="140" width="24" height="16" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <path d="M294 148 h10 M300 144 l4 4 l-4 4" fill="none" stroke={INK} strokeWidth="0.95" />
        {/* Image box */}
        <rect x="244" y="164" width="44" height="40" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <path d="M244 164 L288 204 M288 164 L244 204" stroke={INK} strokeWidth="0.7" />
        {/* Focus icon */}
        <rect x="294" y="172" width="20" height="22" rx="3" fill="url(#sc4-ht-light)" stroke={INK} strokeWidth="0.9" strokeDasharray="3 2" />
        <rect x="244" y="210" width="34" height="12" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
      </g>
    </motion.g>

    {/* FOREGROUND LAPTOP (RIGHT) */}
    <motion.g
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.44, ease: DRAW_EASE }}
    >
      {/* Screen lid */}
      <polygon points="348,88 552,102 544,234 342,218" fill="#FFFFFF" stroke={INK} strokeWidth="1.1" />
      <polygon points="356,96 544,109 536,226 350,211" fill="url(#sc4-ht-light)" stroke={INK} strokeWidth="0.95" />
      {/* Staggered crisp white code lines */}
      {[
        [374, 114, 78],
        [388, 126, 98],
        [374, 138, 62],
        [404, 150, 92],
        [374, 162, 118],
        [388, 174, 74],
        [374, 186, 106],
        [404, 198, 68],
      ].map(([x, y, w], i) => (
        <motion.rect
          key={i}
          x={x}
          y={y}
          width={w}
          height="6"
          rx="3"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="0.85"
          transform="skewY(3.8) translate(0,-28)"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
          transition={{ duration: 0.3, delay: 0.16 + i * 0.045 }}
        />
      ))}
      {/* Laptop deck base */}
      <polygon points="342,218 544,234 456,266 254,244" fill="#FFFFFF" stroke={INK} strokeWidth="1.05" />
      <polygon points="254,244 456,266 456,274 254,252" fill="url(#sc4-ht)" stroke={INK} strokeWidth="0.95" />
      <polygon points="456,266 544,234 544,242 456,274" fill="url(#sc4-ht)" stroke={INK} strokeWidth="0.95" />
      {/* Keyboard + Trackpad */}
      <polygon points="340,224 510,238 468,252 298,238" fill="none" stroke={INK} strokeWidth="0.85" />
      <polygon points="344,244 404,250 386,257 326,251" fill="#FFFFFF" stroke={INK} strokeWidth="0.85" />
    </motion.g>
  </svg>
);

/* =====================================================================
   SCENE 5 — Rocket Launch + Rings + Halftone Clouds + Tests / Speed / Results
   ===================================================================== */
export const Scene5Vector: React.FC = () => (
  <svg viewBox="0 0 640 340" className="w-full h-full max-w-[600px]" aria-hidden="true">
    <HalftoneDefs id="sc5" />
    <HorizonFan poly="14,176 74,108 564,108 626,176 564,244 74,244" y={176} />

    {/* PLANE 3: LIVE RESULTS (Bar chart) */}
    <motion.g
      initial={{ opacity: 0, x: -55 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.42, ease: DRAW_EASE }}
    >
      <motion.text x="546" y="96" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.68 }}>Live results</motion.text>
      <polygon points="494,116 588,128 588,228 494,218" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(6) translate(0,-58)">
        <line x1="506" y1="210" x2="578" y2="210" stroke={INK} strokeWidth="0.9" />
        <rect x="512" y="186" width="12" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <rect x="530" y="170" width="12" height="40" fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
        <rect x="548" y="152" width="12" height="58" fill="url(#sc5-ht)" stroke={INK} strokeWidth="0.9" />
        <InkPath d="M512 178 L536 160 L562 140 M554 140 L562 140 L562 148" delay={0.62} strokeWidth={1.15} />
      </g>
    </motion.g>

    {/* PLANE 2: PAGE SPEED (Gauge) */}
    <motion.g
      initial={{ opacity: 0, x: -45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.28, ease: DRAW_EASE }}
    >
      <motion.text x="454" y="106" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.54 }}>Page speed</motion.text>
      <polygon points="396,124 504,136 504,242 396,232" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="translate(450,192) skewY(5)">
        <path d="M-34 8 a34 34 0 1 1 68 0" fill="#FFFFFF" stroke={INK} strokeWidth="1.15" />
        <path d="M-26 8 a26 26 0 1 1 52 0" fill="none" stroke={INK} strokeWidth="0.9" strokeDasharray="2 4" />
        <motion.line
          x1="0"
          y1="8"
          x2="20"
          y2="-14"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ rotate: -80 }}
          animate={{ rotate: 0 }}
          style={{ transformOrigin: "0px 8px" }}
          transition={{ duration: 0.65, delay: 0.52, ease: DRAW_EASE }}
        />
        <circle cx="0" cy="8" r="4" fill={INK} />
        <line x1="-22" y1="22" x2="22" y2="22" stroke={INK} strokeWidth="1" />
      </g>
    </motion.g>

    {/* PLANE 1: TESTS PASSED */}
    <motion.g
      initial={{ opacity: 0, x: -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay: 0.14, ease: DRAW_EASE }}
    >
      <motion.text x="356" y="118" textAnchor="middle" fill="#4C4D61" fontSize="11.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>Tests passed</motion.text>
      <polygon points="300,136 404,148 404,256 300,246" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <g transform="skewY(6) translate(0,-42)">
        {[158, 178, 198].map((y, idx) => (
          <g key={y}>
            <circle cx="318" cy={y} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
            <InkPath
              d={`M315 ${y} l2.2 2.2 l4 -4.5`}
              delay={0.42 + idx * 0.1}
              duration={0.25}
              strokeWidth={1.15}
            />
            <line x1="330" y1={y} x2={idx === 1 ? "384" : "390"} y2={y} stroke={INK} strokeWidth="1" />
          </g>
        ))}
        <rect x="312" y="218" width="80" height="9" rx="4.5" fill="url(#sc5-ht)" stroke={INK} strokeWidth="0.9" />
      </g>
    </motion.g>

    {/* FOREGROUND ROCKET + 3D RINGS + HALFTONE CLOUDS */}
    <motion.g
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: DRAW_EASE }}
    >
      {/* Octagonal launch pad */}
      <polygon points="88,248 232,262 252,252 108,238" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
      <polygon points="88,248 232,262 232,270 88,256" fill="url(#sc5-ht)" stroke={INK} strokeWidth="0.95" />

      {/* Back halves of concentric 3D rings */}
      <path d="M98 188 A58 24 -22 0 1 206 144" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M98 188 A58 24 -22 0 1 206 144" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <path d="M124 142 A42 18 -22 0 1 208 110" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M124 142 A42 18 -22 0 1 208 110" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />

      {/* Rocket fuselage */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M214 58 L206 86 L186 122 L152 198 L128 184 L164 110 L190 76 Z"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="1.05"
        />
        <line x1="186" y1="80" x2="206" y2="90" stroke={INK} strokeWidth="0.9" />
        <circle cx="176" cy="116" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
      </motion.g>

      {/* Front halves of concentric 3D rings (occluding rocket for real depth!) */}
      <path d="M206 144 A58 24 -22 0 1 98 188" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M206 144 A58 24 -22 0 1 98 188" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      <path d="M208 110 A42 18 -22 0 1 124 142" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M208 110 A42 18 -22 0 1 124 142" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />

      {/* Billowing halftone clouds */}
      <path
        d="M84 242 C72 226, 86 208, 108 214 C118 196, 148 194, 162 210 C178 198, 206 204, 214 222 C232 218, 246 234, 236 250 Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1"
      />
      <path
        d="M90 242 C82 230, 92 218, 110 222 C120 208, 144 206, 158 220 C174 210, 198 216, 206 230 C222 226, 232 238, 224 248 Z"
        fill="url(#sc5-ht)"
      />
    </motion.g>
  </svg>
);
