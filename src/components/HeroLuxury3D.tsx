"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Calendar, ChevronDown, Film, MapPin, Loader2 } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";

export function HeroLuxury3D() {
  const { couple, event, shloka } = weddingConfig;
  const [openingVideo, setOpeningVideo] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(event.weddingDateIso).getTime();
    const updateCountdown = () => {
      const diff = target - new Date().getTime();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [event.weddingDateIso]);

  const scrollToDetails = () => {
    const el = document.getElementById("ganesh-invocation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full min-h-[94vh] sm:min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#17040F] via-[#26071A] to-[#1F0615]">
      {/* Warm Gold Spotlight & Subtle Architectural Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(212,175,55,0.22)_0%,rgba(122,29,73,0.25)_38%,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10 bg-gradient-to-t from-[#FFF9FB] via-[#FFF9FB]/45 to-transparent"
        aria-hidden="true"
      />

      {/* TOP ROYAL NAVIGATION BAR */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-5 pb-2 flex items-center justify-between">
        {/* Auspicious Invocation Pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-[#FDE68A]/45 text-[#FDE68A] shadow-md">
          <span className="text-xs">🕉️</span>
          <span className="font-serif text-[11px] sm:text-xs font-semibold tracking-widest text-[#FFF9E6]">
            {shloka.sanskritTop}
          </span>
        </div>

        {/* Quick Nav Pills on Desktop */}
        <nav className="hidden md:flex items-center gap-6 px-6 py-2 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-xs font-serif uppercase tracking-[0.18em] text-[#FFF9E6]/90">
          <a href="#wedding-events" className="hover:text-[#FDE68A] transition-colors">
            Events
          </a>
          <a href="#wedding-venue" className="hover:text-[#FDE68A] transition-colors">
            Venue
          </a>
          <a href="#rsvp-section" className="hover:text-[#FDE68A] transition-colors">
            RSVP
          </a>
          <a href="#wardrobe-planner" className="hover:text-[#FDE68A] transition-colors">
            Attire
          </a>
        </nav>

        {/* Video Teaser Button (Prefetched for instant redirect) */}
        <Link
          href="/video"
          onClick={() => setOpeningVideo(true)}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37]/30 to-[#B45309]/30 hover:from-[#D4AF37]/50 hover:to-[#B45309]/50 backdrop-blur-md border border-[#FDE68A]/60 text-[#FFF9E6] font-serif text-[11px] sm:text-xs uppercase tracking-wider font-semibold shadow-md transition-all active:scale-95"
        >
          {openingVideo ? (
            <Loader2 className="w-3.5 h-3.5 text-[#FDE68A] animate-spin" />
          ) : (
            <Film className="w-3.5 h-3.5 text-[#FDE68A]" />
          )}
          <span>{openingVideo ? "Opening..." : "Watch Video"}</span>
        </Link>
      </header>

      {/* HERO MAIN STAGE: ROYAL MUGHAL ARCH PORTRAIT + EDITORIAL TYPOGRAPHY */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-5 md:gap-8 py-2">
        {/* COUPLE PORTRAIT IN ROYAL MUGHAL ARCH HALO */}
        <div className="md:col-span-6 md:order-2 flex justify-center items-end relative">
          <div className="relative flex items-end justify-center w-full max-w-[330px] sm:max-w-[390px] md:max-w-[440px]">
            {/* Double Hairline Golden Royal Arch Frame behind Couple */}
            <div
              className="pointer-events-none absolute inset-x-4 top-2 bottom-2 rounded-t-[200px] rounded-b-3xl border border-[#FDE68A]/35 bg-gradient-to-b from-[#D4AF37]/10 via-[#4A0E2E]/20 to-transparent shadow-[0_0_50px_rgba(212,175,55,0.12)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-6 top-4 bottom-4 rounded-t-[190px] rounded-b-2xl border border-[#FDE68A]/20"
              aria-hidden="true"
            />

            <div className="relative w-full aspect-[1440/1950] max-h-[52vh] md:max-h-[75vh] pt-4">
              <Image
                src="/images/Pic_hi.jpg"
                alt="Arpita & Manish Wedding Celebration"
                fill
                priority
                className="object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
                sizes="(max-width: 768px) 340px, 460px"
              />
              {/* Soft base blend */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1F0615] via-[#1F0615]/60 to-transparent" />
            </div>
          </div>
        </div>

        {/* ROYAL TYPOGRAPHY, MONOGRAM & COUNTDOWN */}
        <div className="md:col-span-6 md:order-1 flex flex-col items-center md:items-start text-center md:text-left pb-4 md:pb-0">
          {/* Couple Monogram Badge A ♡ M directly above Together Forever */}
          <div className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-[#FDE68A]/70 shadow-[0_4px_20px_rgba(0,0,0,0.5)] mb-3">
            <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-[#FDE68A]">
              {couple.bride[0]}
            </span>
            <Heart className="w-4 h-4 fill-[#F43F5E] text-[#F43F5E]" />
            <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-[#FDE68A]">
              {couple.groom[0]}
            </span>
          </div>

          {/* "Together Forever" Banner */}
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2 text-[#FDE68A] text-xs font-serif uppercase tracking-[0.28em] font-semibold">
            <span className="h-[1px] w-7 bg-[#FDE68A]/70" />
            <span>Together Forever</span>
            <span className="h-[1px] w-7 bg-[#FDE68A]/70" />
          </div>

          {/* Couple Names in Royal Luxury Serif */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-wider drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] leading-tight">
            {couple.bride}
            <span className="inline-block mx-3 md:block md:mx-0 text-3xl sm:text-4xl text-[#FDE68A] font-cormorant italic font-normal">
              &amp;
            </span>
            {couple.groom}
          </h1>

          {/* Romantic Subtitle */}
          <p className="font-cormorant italic text-base sm:text-xl text-[#FCE7F3]/95 font-medium tracking-wide mt-2">
            Two hearts, one sacred journey &mdash; join us with your blessings.
          </p>

          {/* Wedding Date & City Summary Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#FDE68A]/50 text-[#FFF9E6] text-xs font-serif tracking-wider font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span>{event.weddingDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white/95 text-xs font-serif tracking-wider font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span>Ballygunge, {event.city}</span>
            </span>
          </div>

          {/* 4 FROSTED GLASS COUNTDOWN CARDS */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-[360px] mt-5">
            {[
              { label: "Days", val: timeLeft.days },
              { label: "Hours", val: timeLeft.hours },
              { label: "Mins", val: timeLeft.minutes },
              { label: "Secs", val: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl p-2.5 sm:p-3 flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-[#FDE68A]/40 shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
              >
                <div className="absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDE68A]/80 to-transparent" />
                <span className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                  {item.val.toString().padStart(2, "0")}
                </span>
                <span className="text-[10px] tracking-wider text-[#FDE68A] font-serif uppercase mt-0.5 font-bold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Hero Primary CTAs */}
          <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <a
              href="#rsvp-section"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FDE68A] to-[#D4AF37] text-[#2C061A] font-serif text-xs uppercase tracking-wider font-bold shadow-[0_6px_22px_rgba(212,175,55,0.35)] hover:brightness-110 active:scale-95 transition-all"
            >
              <Heart className="w-3.5 h-3.5 fill-[#4A0E2E] text-[#4A0E2E]" />
              <span>RSVP Now</span>
            </a>

            <Link
              href="/video"
              onClick={() => setOpeningVideo(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF9E6] border border-[#FDE68A]/50 font-serif text-xs uppercase tracking-wider font-bold backdrop-blur-md active:scale-95 transition-all"
            >
              {openingVideo ? (
                <Loader2 className="w-3.5 h-3.5 text-[#FDE68A] animate-spin" />
              ) : (
                <Film className="w-3.5 h-3.5 text-[#FDE68A]" />
              )}
              <span>{openingVideo ? "Opening..." : "Video Invitation"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* CLEAN SCROLL DOWN BUTTON */}
      <div className="relative z-20 pb-8 flex justify-center">
        <button
          onClick={scrollToDetails}
          className="w-10 h-10 rounded-full bg-[#4A0E2E]/85 hover:bg-[#4A0E2E] border border-[#FDE68A]/70 flex items-center justify-center text-[#FDE68A] shadow-lg active:scale-95 transition-all cursor-pointer"
          aria-label="Scroll to Invitation Details"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
