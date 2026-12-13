"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ChevronDown, Heart, Loader2, Play } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { PalaceBackground } from "./PalaceBackground";
import { RoyalJharokhaFrame } from "./RoyalJharokhaFrame";
import { HeroMusicButton } from "./MusicController";

interface WeddingHeroProps {
  revealActive?: boolean;
}

/**
 * Full-screen Royal Udaipur Palace Hero featuring two-column desktop symmetry,
 * curated mobile flow, scalloped Jharokha frame around Pic_hi.jpg, and celebratory CTAs.
 */
export function WeddingHero({ revealActive = true }: WeddingHeroProps) {
  const { couple, event } = weddingConfig;
  const heroRef = useRef<HTMLElement>(null);
  const introStaggerRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedTextRef = useRef(false);
  const [openingVideo, setOpeningVideo] = useState(false);

  // Staggered GSAP entrance synchronized with Stage 3 of RoyalOpeningIntro
  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = introStaggerRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = container.querySelectorAll("[data-hero-stagger]");
    if (reduced || !items.length) return;

    if (!revealActive) {
      gsap.set(items, { opacity: 0, y: 18 });
      return;
    }

    if (hasAnimatedTextRef.current) return;
    hasAnimatedTextRef.current = true;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [revealActive]);

  const scrollToCountdown = () => {
    const target = document.getElementById("wedding-countdown");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="wedding-hero"
      className="relative w-full min-h-[100dvh] flex flex-col justify-between overflow-x-clip overflow-y-hidden text-[#FFF9E6]"
    >
      {/* Multilayered Midnight Plum Night Sky, Mountains, Illuminated Palace & Foreground */}
      <PalaceBackground heroRef={heroRef} />

      {/* MINIMAL TRANSPARENT TOP NAVIGATION (z-[22], Safe Area aware) */}
      <header className="relative z-[22] w-full max-w-7xl mx-auto px-4 sm:px-10 pt-[max(0.85rem,env(safe-area-inset-top))] sm:pt-6 pb-1 flex items-center justify-between">
        {/* Top-Left Golden A ♥ M Monogram */}
        <a
          href="#wedding-hero"
          className="inline-flex items-center gap-1.5 font-serif text-base sm:text-lg font-semibold tracking-[0.22em] text-[#FDE68A] hover:text-[#FFF9E6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] rounded-full px-1.5 py-1"
          aria-label={`${couple.fullName} Home`}
        >
          <span>{couple.bride[0]}</span>
          <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#FDE68A]" />
          <span>{couple.groom[0]}</span>
        </a>

        {/* Minimal Desktop Navigation Anchors */}
        <nav
          aria-label="Primary invitation links"
          className="hidden md:flex items-center gap-7 font-sans text-[11px] uppercase tracking-[0.24em] text-[#FFF9E6]/80"
        >
          <a href="#couple-intro" className="hover:text-[#FDE68A] transition-colors py-1">
            Blessings
          </a>
          <a href="#wedding-events" className="hover:text-[#FDE68A] transition-colors py-1">
            Ceremonies
          </a>
          <a href="#wedding-venue" className="hover:text-[#FDE68A] transition-colors py-1">
            Venue
          </a>
          <a href="#rsvp-section" className="hover:text-[#FDE68A] transition-colors py-1">
            RSVP
          </a>
        </nav>

        {/* Top-Right Music Speaker Control */}
        <HeroMusicButton />
      </header>

      {/* HERO MAIN COMPOSITION (z-[20] — Strictly above Palace z-[7] & Fireworks z-[5]) */}
      <div
        ref={introStaggerRef}
        className="relative z-[20] w-full max-w-7xl mx-auto px-4 sm:px-10 flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-y-1.5 min-[360px]:gap-y-2.5 sm:gap-y-4 md:gap-x-8 py-0.5 sm:py-4"
      >
        {/* 1. LEFT TOP TEXT BLOCK (Mobile Item 2-4 / Desktop Left Upper) */}
        <div className="md:col-span-6 md:col-start-1 md:row-start-1 md:self-end flex flex-col items-center md:items-start text-center md:text-left pt-1 md:pt-6">
          {/* Small Decorative Royal Ornament */}
          <div data-hero-stagger className="mb-2 flex items-center gap-2 opacity-90">
            <svg viewBox="0 0 64 20" className="w-14 h-4 text-[#FDE68A]" fill="none" aria-hidden="true">
              <path d="M2 10 L20 10 M44 10 L62 10" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" />
              <path d="M32 3 L37 10 L32 17 L27 10 Z" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(253,230,138,0.18)" />
              <circle cx="32" cy="10" r="1.5" fill="#FDE68A" />
            </svg>
          </div>

          <p
            data-hero-stagger
            className="font-serif uppercase tracking-[0.34em] text-[#FDE68A]/90 font-medium"
            style={{ fontSize: "clamp(0.68rem, 1.4vw, 0.85rem)" }}
          >
            The Wedding Of
          </p>

          {/* Desktop Stacked Display Names with Calligraphic Ampersand */}
          <div data-hero-stagger className="mt-2 sm:mt-3 w-full">
            <h1 className="font-cormorant font-normal text-[#FFF9E6] leading-[0.98] tracking-wide drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              {/* Mobile inline elegance */}
              <span
                className="md:hidden inline-flex items-baseline justify-center gap-2.5 flex-wrap"
                style={{ fontSize: "clamp(2.35rem, 10vw, 3.2rem)" }}
              >
                <span>{couple.bride}</span>
                <span
                  className="font-calligraphy text-[#FDE68A] font-normal px-0.5"
                  style={{ fontSize: "clamp(2rem, 8.5vw, 2.75rem)" }}
                >
                  &amp;
                </span>
                <span>{couple.groom}</span>
              </span>

              {/* Desktop composed stacked names matching reference artwork */}
              <span className="hidden md:flex flex-col items-start">
                <span style={{ fontSize: "clamp(3.3rem, 5.4vw, 4.9rem)" }}>
                  {couple.bride}
                </span>
                <span className="flex items-center gap-4 my-1.5 w-64">
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-[#FDE68A]" />
                  <span
                    className="font-calligraphy text-[#FDE68A] leading-none"
                    style={{ fontSize: "clamp(2.4rem, 3.6vw, 3.2rem)" }}
                  >
                    &amp;
                  </span>
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/80 to-[#FDE68A]" />
                </span>
                <span style={{ fontSize: "clamp(3.3rem, 5.4vw, 4.9rem)" }}>
                  {couple.groom}
                </span>
              </span>
            </h1>
          </div>

          {/* Auspicious Wedding Date in Cinzel */}
          <p
            data-hero-stagger
            className="mt-1.5 min-[360px]:mt-2.5 md:mt-4 font-serif uppercase tracking-[0.26em] text-[#FFF9E6]/90 font-medium"
            style={{ fontSize: "clamp(0.72rem, 1.4vw, 0.96rem)" }}
          >
            18 January 2027
          </p>
        </div>

        {/* 2. RIGHT COLUMN — ROYAL JHAROKHA COUPLE PORTRAIT (Mobile Item 5 / Desktop Right 50%) */}
        <div
          data-hero-stagger
          className="md:col-span-6 md:col-start-7 md:row-start-1 md:row-span-2 md:self-center flex justify-center items-center py-1 md:py-2"
        >
          <RoyalJharokhaFrame
            imageSrc="/images/Pic_hi.jpg"
            alt={`${couple.fullName} Wedding Portrait`}
            revealActive={revealActive}
          />
        </div>

        {/* 3. LEFT BOTTOM — INVITATION LINE & PREMIUM ACTIONS (Mobile Item 6-7 / Desktop Left Lower) */}
        <div className="md:col-span-6 md:col-start-1 md:row-start-2 md:self-start flex flex-col items-center md:items-start text-center md:text-left pb-1 sm:pb-2 md:pb-6">
          <p
            data-hero-stagger
            className="font-cormorant italic text-[#FFF9E6]/85 max-w-md leading-snug sm:leading-relaxed mb-2.5 min-[360px]:mb-3.5 md:mb-5"
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)" }}
          >
            &ldquo;{event.tagline}&rdquo;
          </p>

          <div
            data-hero-stagger
            className="flex flex-col sm:flex-row items-center md:items-center gap-2 min-[360px]:gap-2.5 sm:gap-3.5 w-full sm:w-auto"
          >
            {/* Gold-Filled Primary RSVP Now Button with light sweep on hover */}
            <a
              href="#rsvp-section"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 min-h-[44px] w-full max-w-[230px] sm:w-auto px-7 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#B8860B] text-[#3B0A24] font-sans text-xs uppercase tracking-[0.2em] font-bold border border-[#FFF8DC]/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_10px_28px_rgba(0,0,0,0.45)] hover:brightness-105 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A]"
            >
              <span
                className="pointer-events-none absolute inset-y-0 -left-12 w-10 bg-white/35 skew-x-[-22deg] group-hover:translate-x-[260px] transition-transform duration-700"
                aria-hidden="true"
              />
              <span className="relative">RSVP Now</span>
            </a>

            {/* Outlined Circular Play Icon + Watch Video CTA */}
            <Link
              href="/video"
              onClick={() => setOpeningVideo(true)}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] w-full max-w-[230px] sm:w-auto px-6 py-2 rounded-full bg-black/25 hover:bg-white/10 border border-[#FDE68A]/55 text-[#FFF9E6] font-sans text-xs uppercase tracking-[0.18em] font-semibold backdrop-blur-sm hover:border-[#FDE68A] hover:shadow-[0_0_20px_rgba(253,230,138,0.22)] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A]"
            >
              <span className="w-7 h-7 rounded-full border border-[#FDE68A]/80 flex items-center justify-center bg-[#3B0A24]/50 group-hover:bg-[#D4AF37] group-hover:text-[#3B0A24] transition-colors">
                {openingVideo ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                )}
              </span>
              <span>{openingVideo ? "Loading Video..." : "Watch Video"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ANIMATED GOLDEN SCROLL-DOWN INDICATOR (z-[22], Safe Area aware) */}
      <div className="relative z-[22] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-6 flex justify-center">
        <button
          type="button"
          onClick={scrollToCountdown}
          aria-label="Scroll to wedding countdown"
          className="group p-2.5 text-[#FDE68A]/85 hover:text-[#FFF9E6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] rounded-full cursor-pointer"
        >
          <ChevronDown className="w-6 h-6 transition-transform duration-300 group-hover:translate-y-1" />
        </button>
      </div>
    </section>
  );
}
