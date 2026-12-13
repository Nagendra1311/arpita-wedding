"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "@/config/weddingConfig";
import { GoldenDivider } from "./GoldenDivider";
import { SideReveal } from "./ScrollReveal";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

/**
 * Editorial Royal Countdown positioned directly below the Hero.
 * Preserves the IST target date (weddingDateIso) and shows a celebration message upon completion.
 */
export function WeddingCountdown() {
  const { event, couple } = weddingConfig;
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false,
  });

  useEffect(() => {
    const targetMs = new Date(event.weddingDateIso).getTime();

    const updateTimer = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          completed: true,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        completed: false,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [event.weddingDateIso]);

  const units = [
    { label: "Days", value: timeLeft.days.toString().padStart(2, "0") },
    { label: "Hours", value: timeLeft.hours.toString().padStart(2, "0") },
    { label: "Minutes", value: timeLeft.minutes.toString().padStart(2, "0") },
    { label: "Seconds", value: timeLeft.seconds.toString().padStart(2, "0") },
  ];

  return (
    <section
      id="wedding-countdown"
      className="relative w-full py-14 sm:py-20 px-4 text-[#FFF9E6] overflow-x-clip"
    >
      {/* Layered Deep Burgundy Background behind Fireworks (z-[1]) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#1F0615] via-[#3B0A24] to-[#29091C]"
        aria-hidden="true"
      />

      {/* Subtle Royal Ornamental Lattice Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(253, 230, 138, 0.16) 0%, transparent 62%)",
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] z-[12] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      {/* Content strictly at z-[20] */}
      <div className="relative z-[20] max-w-4xl mx-auto text-center">
        <SideReveal direction="up" distance={28}>
          <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#FDE68A]/90 font-semibold">
            Counting The Auspicious Moments
          </p>
          <h2 className="mt-2 font-cormorant italic text-2xl sm:text-3xl md:text-4xl text-[#FFF9E6] font-normal tracking-wide">
            Until {couple.bride} &amp; {couple.groom} Become One
          </h2>
        </SideReveal>

        <GoldenDivider variant="dark" className="my-5" />

        {timeLeft.completed ? (
          <SideReveal direction="up" delay={0.1}>
            <div className="py-6 px-6 rounded-2xl border border-[#D4AF37]/50 bg-[#1F0615]/50 backdrop-blur-sm max-w-xl mx-auto">
              <p className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[#FDE68A] uppercase">
                Shubh Vivah &bull; The Celebration Has Begun
              </p>
              <p className="font-cormorant italic text-lg text-[#FFF9E6]/90 mt-2">
                Thank you for blessing {couple.fullName} with your warmth and presence!
              </p>
            </div>
          </SideReveal>
        ) : (
          <SideReveal direction="up" delay={0.08}>
            <div className="mx-auto max-w-3xl py-5 sm:py-8 px-1.5 min-[360px]:px-3 sm:px-8 border-y border-[#D4AF37]/30 bg-gradient-to-r from-transparent via-[#1F0615]/45 to-transparent">
              <div className="grid grid-cols-4 items-center">
                {units.map((unit, idx) => (
                  <div key={unit.label} className="relative flex flex-col items-center py-1.5 sm:py-2 px-0.5">
                    {/* Fine Golden Vertical Hairline Separators */}
                    {idx > 0 && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-10 sm:h-16 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/55 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative h-10 min-[360px]:h-12 sm:h-16 flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={unit.value}
                          initial={{ y: 12, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -12, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="font-serif text-2xl min-[360px]:text-3xl sm:text-5xl md:text-6xl font-medium tracking-wider bg-gradient-to-b from-[#FFF8DC] via-[#FDE68A] to-[#D4AF37] bg-clip-text text-transparent"
                        >
                          {unit.value}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <span className="mt-1 sm:mt-1.5 font-sans text-[8px] min-[360px]:text-[9px] sm:text-xs uppercase tracking-[0.12em] min-[360px]:tracking-[0.18em] sm:tracking-[0.26em] text-[#FDE68A]/85 font-medium">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SideReveal>
        )}

        <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.26em] text-[#FFF9E6]/75">
          {event.weddingDateFormatted} &bull; {event.venueName}, {event.city}
        </p>
      </div>

      {/* Smooth Transition Gradient from Burgundy Countdown -> Ivory Couple Parchment */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-[11] bg-gradient-to-b from-transparent to-[#FFFDF9]"
        aria-hidden="true"
      />
    </section>
  );
}
