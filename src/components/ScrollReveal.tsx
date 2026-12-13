"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface SideRevealProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * Smooth scroll-triggered reveal with subtle 3D scale settle powered by Framer Motion.
 */
export function SideReveal({
  children,
  direction = "left",
  delay = 0,
  distance = 48,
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
      : direction === "down"
      ? { x: 0, y: -Math.round(distance * 0.65) }
      : { x: 0, y: Math.round(distance * 0.7) };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.965, ...initialOffset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxDepthWrapperProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Framer Motion scroll-linked vertical depth drift for nested visual accents.
 */
export function ParallaxDepthWrapper({
  children,
  offset = 24,
  className = "",
}: ParallaxDepthWrapperProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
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
