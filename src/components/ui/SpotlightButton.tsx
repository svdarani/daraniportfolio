"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface SpotlightButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "dark" | "light";
  className?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
}

export const SpotlightButton: React.FC<SpotlightButtonProps> = ({
  children,
  onClick,
  type = "button",
  variant = "dark",
  className = "",
  ariaLabel,
  ariaExpanded,
  ariaControls,
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
  };

  const isDark = variant === "dark";

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-full cursor-pointer select-none transition-shadow duration-300 ${
        isDark
          ? "bg-[#06091A] text-white border border-white/25 shadow-[0_14px_34px_rgba(3,7,28,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_18px_42px_rgba(15,43,216,0.4)]"
          : "bg-white text-[#070B1E] border border-[#DCE3F2] shadow-[0_14px_34px_rgba(3,7,28,0.22)] hover:shadow-[0_18px_42px_rgba(15,43,216,0.22)]"
      } ${className}`}
    >
      {/* Interactive Cursor-Tracking Radial Spotlight Glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: isDark
            ? `radial-gradient(120px circle at ${spot.x}px ${spot.y}px, rgba(127,154,209,0.55), rgba(40,69,236,0.25) 45%, transparent 75%)`
            : `radial-gradient(120px circle at ${spot.x}px ${spot.y}px, rgba(15,43,216,0.16), rgba(127,154,209,0.18) 45%, transparent 75%)`,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
};
