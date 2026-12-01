"use client";

import React from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

interface SideRevealProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * Smooth side-reveal entrance animation triggered as guest scrolls down
 */
export function SideReveal({
  children,
  direction = "left",
  delay = 0,
  distance = 52,
  className = "",
}: SideRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "left"
      ? { x: -distance, y: 0 }
      : direction === "right"
      ? { x: distance, y: 0 }
      : { x: 0, y: Math.round(distance * 0.7) };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hairline metallic gold reading progress bar along top of screen
 */
export function GoldScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-[#B45309] via-[#FDE68A] to-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.6)]"
      aria-hidden="true"
    />
  );
}
