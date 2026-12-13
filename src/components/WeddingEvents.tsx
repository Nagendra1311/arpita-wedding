"use client";

import React, { useEffect, useRef } from "react";
import { Music, Sun, Heart, Clock, CalendarPlus, Sparkles, MapPin } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { GoldenDivider } from "./GoldenDivider";
import { SideReveal } from "./ScrollReveal";
import { Card3DTilt } from "./Card3DTilt";

function buildCalendarUrl(title: string, calDate?: string, description?: string) {
  const { couple, event } = weddingConfig;
  const gCalText = encodeURIComponent(`${couple.fullName} - ${title}`);
  const gCalDetails = encodeURIComponent(`${description || ""}\n\n${couple.hashtag}`);
  const gCalLocation = encodeURIComponent(`${event.venueName}, ${event.venueAddress}`);
  const dates = calDate || "20270118T133000Z/20270118T183000Z";
  return `https://www.google.com/calendar/render?action=TEMPLATE&text=${gCalText}&dates=${dates}&details=${gCalDetails}&location=${gCalLocation}`;
}

/**
 * Curated Wedding Events showcasing three distinct atmospheric royal chapters:
 * 1. Sangeet — Deep Royal Plum with champagne gold & musical stage motifs
 * 2. Haldi — Sunlit Soft Ivory & Marigold Yellow floral morning warmth
 * 3. Wedding Ceremony — Deep Burgundy with traditional Rajputana Mandap architecture
 */
export function WeddingEvents() {
  const { events, event } = weddingConfig;
  const haldiRef = useRef<HTMLDivElement | null>(null);
  const haldiPetalsFiredRef = useRef(false);

  const sangeet = events.find((e) => e.title.toLowerCase() === "sangeet") || events[0];
  const haldi = events.find((e) => e.title.toLowerCase() === "haldi") || events[1];
  const wedding = events.find((e) => e.title.toLowerCase() === "wedding") || events[2];

  // Brief romantic floral petal flutter when guest scrolls into sunlit Haldi ceremony
  useEffect(() => {
    const el = haldiRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !haldiPetalsFiredRef.current) {
          haldiPetalsFiredRef.current = true;
          window.dispatchEvent(
            new CustomEvent("royal:rose-petals", { detail: { count: 10 } })
          );
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="wedding-events" className="relative w-full">
      {/* ========================================================
          CHAPTER 1: SANGEET (Deep Royal Plum + Champagne Gold)
          Background at z-[1] lets z-[5] Double Burst fireworks shine
         ======================================================== */}
      <section
        id="sangeet-section"
        className="relative w-full py-16 sm:py-24 px-4 overflow-x-clip text-[#FFF9E6]"
      >
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#29091C] via-[#4A0E2E] to-[#29091C]"
          aria-hidden="true"
        />
        {/* Stage Spotlight & Ambient Musical Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 35%, rgba(253, 230, 138, 0.14) 0%, rgba(190, 18, 60, 0.14) 48%, transparent 78%)",
          }}
          aria-hidden="true"
        />
        {/* Smooth top gradient from Couple Ivory Parchment */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-14 z-[11] bg-gradient-to-b from-[#FFFDF9] to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-[20] max-w-4xl mx-auto">
          <SideReveal direction="up">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 border border-[#FDE68A]/45 text-[#FDE68A] text-[11px] font-sans uppercase tracking-[0.26em] font-semibold mb-3">
                <Music className="w-3.5 h-3.5" />
                <span>Chapter One &bull; Evening Soiree</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF9E6] tracking-wider">
                Sangeet Night
              </h2>
              <GoldenDivider variant="dark" className="my-3" />
              <p className="font-cormorant italic text-lg sm:text-xl text-[#FFF9E6]/85 max-w-xl mx-auto">
                {sangeet.subTitle}
              </p>
            </div>
          </SideReveal>

          <SideReveal direction="up" delay={0.1}>
            <Card3DTilt intensity={5} glare={true}>
              <div className="relative rounded-3xl bg-gradient-to-br from-[#3B0A24]/90 via-[#29091C]/95 to-[#1F0615]/95 border border-[#D4AF37]/55 p-6 sm:p-10 shadow-[0_24px_65px_rgba(0,0,0,0.5)] overflow-hidden">
                {/* Delicate Musical Wave Motif Ornament */}
                <svg
                  viewBox="0 0 600 80"
                  className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-16 opacity-20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 45 Q75 15 150 45 T300 45 T450 45 T600 45"
                    stroke="#FDE68A"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 56 Q75 30 150 56 T300 56 T450 56 T600 56"
                    stroke="#D4AF37"
                    strokeWidth="0.9"
                    strokeDasharray="4 4"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center text-center md:border-r md:border-[#D4AF37]/30 md:pr-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#B8860B] via-[#D4AF37] to-[#FDE68A] p-[2px] shadow-[0_0_25px_rgba(212,175,55,0.4)] mb-4">
                      <div className="w-full h-full rounded-full bg-[#29091C] flex items-center justify-center">
                        <Music className="w-7 h-7 text-[#FDE68A]" />
                      </div>
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#FDE68A] tracking-widest uppercase">
                      {sangeet.date}
                    </span>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 border border-[#FDE68A]/35 text-xs font-sans text-[#FFF9E6]">
                      <Clock className="w-3.5 h-3.5 text-[#FDE68A]" />
                      <span>
                        {sangeet.time} &bull; {sangeet.timingDetail}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-7 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.22em] text-[#FFB347] font-semibold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Theme: {sangeet.theme}</span>
                    </div>
                    <p className="font-cormorant italic text-lg sm:text-xl text-[#FFF9E6]/95 leading-relaxed mb-4">
                      {sangeet.description}
                    </p>
                    <div className="p-3.5 rounded-2xl bg-black/25 border border-[#D4AF37]/30 mb-5">
                      <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#FDE68A]/75 font-semibold">
                        Dress Code
                      </span>
                      <span className="font-serif text-sm font-semibold text-[#FFF9E6] mt-0.5 block">
                        {sangeet.dressCode}
                      </span>
                    </div>
                    <a
                      href={buildCalendarUrl(sangeet.title, sangeet.calDate, sangeet.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#B8860B] text-[#3B0A24] font-sans text-[11px] uppercase tracking-[0.18em] font-bold shadow-md hover:brightness-105 active:scale-95 transition-all"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Add Sangeet to Calendar</span>
                    </a>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </SideReveal>
        </div>

        {/* Smooth Curved Transition -> Bright Sunlit Haldi */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-[11] bg-gradient-to-b from-transparent to-[#FFFDF9]"
          aria-hidden="true"
        />
      </section>

      {/* ========================================================
          CHAPTER 2: HALDI (Bright Ivory & Sunlit Marigold Morning)
          Placed at z-[10] above z-[5] nighttime fireworks so Haldi stays sunlit
         ======================================================== */}
      <section
        ref={haldiRef}
        id="haldi-section"
        className="relative z-[10] w-full py-16 sm:py-24 px-4 overflow-x-clip text-[#3B0A24] bg-gradient-to-b from-[#FFFDF9] via-[#FFF4D2] to-[#FFF9EC]"
      >
        {/* Warm Morning Sunlight Radiance */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 18%, rgba(251, 191, 36, 0.24) 0%, rgba(253, 230, 138, 0.14) 52%, transparent 78%)",
          }}
          aria-hidden="true"
        />

        {/* Delicate Marigold Floral Garland Motif Along Top Border */}
        <div className="pointer-events-none relative max-w-4xl mx-auto mb-4 flex justify-center" aria-hidden="true">
          <svg viewBox="0 0 420 36" className="w-72 sm:w-96 h-8 opacity-85" fill="none">
            <path d="M10 6 Q110 30 210 10 Q310 30 410 6" stroke="#D97706" strokeWidth="1.2" strokeOpacity="0.45" />
            {[45, 95, 145, 210, 275, 325, 375].map((cx, i) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy={i === 3 ? 11 : i % 2 === 0 ? 19 : 17}
                  r={i === 3 ? 6.5 : 5}
                  fill={i % 2 === 0 ? "#F59E0B" : "#FBBF24"}
                />
                <circle
                  cx={cx}
                  cy={i === 3 ? 11 : i % 2 === 0 ? 19 : 17}
                  r={2.2}
                  fill="#B45309"
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-[20] max-w-4xl mx-auto">
          <SideReveal direction="left">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF3C7] border border-[#D97706]/35 text-[#92400E] text-[11px] font-sans uppercase tracking-[0.26em] font-semibold mb-3 shadow-sm">
                <Sun className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Chapter Two &bull; Morning Blessings</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#4A0E2E] tracking-wider">
                Auspicious Haldi
              </h2>
              <GoldenDivider variant="light" className="my-3" />
              <p className="font-cormorant italic text-lg sm:text-xl text-[#7A1D49] max-w-xl mx-auto">
                {haldi.subTitle}
              </p>
            </div>
          </SideReveal>

          <SideReveal direction="right" delay={0.1}>
            <Card3DTilt intensity={5} glare={true}>
              <div className="relative rounded-3xl bg-white/92 border-2 border-[#D97706]/40 p-6 sm:p-10 shadow-[0_20px_50px_rgba(180,83,9,0.12)] overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#D97706]" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center text-center md:border-r md:border-[#D97706]/25 md:pr-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D97706] via-[#F59E0B] to-[#FDE68A] flex items-center justify-center shadow-[0_10px_25px_rgba(217,119,6,0.28)] border-2 border-white mb-4">
                      <Sun className="w-7 h-7 text-white" />
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#92400E] tracking-widest uppercase">
                      {haldi.date}
                    </span>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FEF3C7]/80 border border-[#D97706]/30 text-xs font-sans text-[#4A0E2E] font-semibold">
                      <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>
                        {haldi.time} &bull; {haldi.timingDetail}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-7 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.22em] text-[#B45309] font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Theme: {haldi.theme}</span>
                    </div>
                    <p className="font-cormorant italic text-lg sm:text-xl text-[#4A0E2E] leading-relaxed mb-4">
                      {haldi.description}
                    </p>
                    <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#D97706]/30 mb-5">
                      <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#B45309] font-bold">
                        Dress Code
                      </span>
                      <span className="font-serif text-sm font-bold text-[#3B0A24] mt-0.5 block">
                        {haldi.dressCode}
                      </span>
                    </div>
                    <a
                      href={buildCalendarUrl(haldi.title, haldi.calDate, haldi.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#B45309] to-[#D97706] text-white font-sans text-[11px] uppercase tracking-[0.18em] font-bold shadow-md hover:brightness-105 active:scale-95 transition-all"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Add Haldi to Calendar</span>
                    </a>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </SideReveal>
        </div>

        {/* Soft Blend Into Deep Royal Burgundy Wedding Night */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#29091C]"
          aria-hidden="true"
        />
      </section>

      {/* ========================================================
          CHAPTER 3: THE WEDDING CEREMONY (Deep Royal Burgundy & Mandap)
          Background at z-[1] allows Chrysanthemum & Willow fireworks behind card
         ======================================================== */}
      <section
        id="wedding-section"
        className="relative w-full py-16 sm:py-24 px-4 overflow-x-clip text-[#FFF9E6]"
      >
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#29091C] via-[#3B0A24] to-[#1F0615]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 42%, rgba(253, 230, 138, 0.16) 0%, rgba(136, 19, 55, 0.18) 50%, transparent 78%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-[20] max-w-4xl mx-auto">
          <SideReveal direction="up">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 border border-[#FDE68A]/55 text-[#FDE68A] text-[11px] font-sans uppercase tracking-[0.26em] font-semibold mb-3">
                <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#FDE68A]" />
                <span>Chapter Three &bull; Main Ceremony</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF9E6] tracking-wider">
                The Royal Wedding
              </h2>
              <GoldenDivider variant="dark" className="my-3" />
              <p className="font-cormorant italic text-lg sm:text-xl text-[#FFF9E6]/90 max-w-xl mx-auto">
                {wedding.subTitle}
              </p>
            </div>
          </SideReveal>

          <SideReveal direction="up" delay={0.1}>
            <Card3DTilt intensity={5} glare={true}>
              <div className="relative rounded-3xl bg-gradient-to-b from-[#3B0A24]/92 via-[#29091C]/96 to-[#1F0615]/96 border border-[#FDE68A]/65 p-6 sm:p-10 shadow-[0_26px_70px_rgba(0,0,0,0.55)] overflow-hidden">
                {/* Traditional Indian Mandap Arch Silhouette Crown Inside Ceremony Frame */}
                <svg
                  viewBox="0 0 800 120"
                  className="pointer-events-none w-full h-14 sm:h-20 -mt-2 mb-4 opacity-80"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M40 112 L40 42 C40 42 120 42 160 22 C200 42 280 42 320 18 C360 42 400 8 400 8 C400 8 440 42 480 18 C520 42 600 42 640 22 C680 42 760 42 760 42 L760 112"
                    stroke="#D4AF37"
                    strokeWidth="1.6"
                    strokeOpacity="0.72"
                  />
                  {/* Hanging Toran Floral Swags */}
                  <path d="M40 48 Q120 75 200 48 Q280 75 360 48 Q400 66 440 48 Q520 75 600 48 Q680 75 760 48" stroke="#FDE68A" strokeWidth="1" strokeDasharray="3 4" />
                  <circle cx="400" cy="24" r="4" fill="#FDE68A" />
                  <circle cx="160" cy="36" r="3" fill="#FFB347" />
                  <circle cx="640" cy="36" r="3" fill="#FFB347" />
                </svg>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col items-center text-center md:border-r md:border-[#FDE68A]/30 md:pr-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#881337] via-[#BE123C] to-[#D4AF37] p-[2px] shadow-[0_0_30px_rgba(253,230,138,0.35)] mb-4">
                      <div className="w-full h-full rounded-full bg-[#29091C] flex items-center justify-center">
                        <Heart className="w-7 h-7 fill-[#D4AF37] text-[#FDE68A]" />
                      </div>
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#FDE68A] tracking-widest uppercase">
                      {wedding.date}
                    </span>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 border border-[#FDE68A]/45 text-xs font-sans text-[#FFF9E6]">
                      <Clock className="w-3.5 h-3.5 text-[#FDE68A]" />
                      <span>
                        {wedding.time} &bull; {wedding.timingDetail}
                      </span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-sans text-[#FDE68A]/80">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{event.venueName}, {event.city}</span>
                    </div>
                  </div>

                  <div className="md:col-span-7 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.22em] text-[#FDE68A] font-semibold mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#FFB347]" />
                      <span>Theme: {wedding.theme}</span>
                    </div>
                    <p className="font-cormorant italic text-lg sm:text-xl text-[#FFF9E6]/95 leading-relaxed mb-4">
                      {wedding.description}
                    </p>
                    <div className="p-3.5 rounded-2xl bg-black/30 border border-[#FDE68A]/30 mb-5">
                      <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#FDE68A]/80 font-semibold">
                        Suggested Attire
                      </span>
                      <span className="font-serif text-sm font-semibold text-[#FFF9E6] mt-0.5 block">
                        {wedding.dressCode}
                      </span>
                    </div>
                    <a
                      href={buildCalendarUrl(wedding.title, wedding.calDate, wedding.description)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#B8860B] text-[#3B0A24] font-sans text-[11px] uppercase tracking-[0.18em] font-bold shadow-[0_8px_22px_rgba(212,175,55,0.3)] hover:brightness-105 active:scale-95 transition-all"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Save Wedding Date</span>
                    </a>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </SideReveal>
        </div>

        {/* Gentle Blend into Venue Champagne Parchment */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-[11] bg-gradient-to-b from-transparent to-[#FFF7E6]"
          aria-hidden="true"
        />
      </section>
    </div>
  );
}
