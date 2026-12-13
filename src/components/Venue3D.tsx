"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Navigation, Copy, Check, MessageCircle, Phone } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { Card3DTilt } from "./Card3DTilt";
import { ShimmerDivider, RoyalLotusCrest } from "./RoyalOrnaments";
import { SideReveal } from "./ScrollReveal";

export function Venue3D() {
  const { event, rsvp } = weddingConfig;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${event.venueName}, ${event.venueAddress}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="wedding-venue"
      className="relative z-[10] w-full py-16 sm:py-24 px-4 overflow-x-clip bg-gradient-to-b from-[#FFF7E6] via-[#FFFDF9] to-[#FFF9FB]"
    >
      <div className="max-w-4xl mx-auto">
        <SideReveal direction="left">
        <div className="text-center mb-8">
          <RoyalLotusCrest className="mb-2" />
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#9F1239] text-xs font-sans uppercase tracking-[0.22em] font-semibold mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#9F1239]" />
            <span>Ceremony Destination</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#4A0E2E] tracking-wider">
            Wedding Venue
          </h2>
          <ShimmerDivider className="my-3" />
        </div>
      </SideReveal>

      <Card3DTilt intensity={5} glare={false}>
        <div className="rounded-3xl bg-white/95 text-[#2C061A] border border-[#D4AF37]/40 shadow-[0_18px_45px_rgba(74,14,46,0.1)] p-5 sm:p-7 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* LEFT (Visual Priority - 7 columns): REAL VENUE PHOTO IN ARCH FRAME */}
            <SideReveal direction="left" delay={0.1} className="md:col-span-7">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-t-[135px] rounded-b-2xl overflow-hidden shadow-[0_18px_40px_rgba(74,14,46,0.25)] border-2 border-[#D4AF37]/85 ring-4 ring-[#FDE68A]/35 group">
                <Image
                  src="/images/venue_palace.jpg"
                  alt={event.venueName}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 540px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-sans tracking-wide font-semibold border border-white/35 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>{event.city} &bull; {event.venueName}</span>
                </div>
              </div>
            </SideReveal>

            {/* RIGHT (5 columns): DARK PLUM DETAILS & ACTIONS ON IVORY */}
            <SideReveal direction="right" delay={0.15} className="md:col-span-5 flex flex-col justify-center text-center md:text-left">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#9A3412] font-bold mb-1">
                Join Us At
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B0A24] tracking-wide">
                {event.venueName}
              </h3>

              <div className="flex items-start justify-center md:justify-start gap-2 font-sans text-xs sm:text-sm text-[#3B0A24]/90 mt-3 font-medium leading-relaxed">
                <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span>{event.venueAddress}</span>
              </div>

              <p className="font-cormorant italic text-base text-[#7A1D49] my-4 leading-relaxed">
                &ldquo;A cherished space in the heart of Ballygunge where two families unite in joy, song, and timeless blessings.&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 font-sans">
                <a
                  href={event.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4A0E2E] via-[#6B1D45] to-[#4A0E2E] text-[#FDE68A] border border-[#D4AF37]/70 text-xs uppercase tracking-wider font-bold shadow-[0_8px_22px_rgba(74,14,46,0.3)] hover:brightness-110 active:scale-95 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions &rarr;</span>
                </a>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF4EC] text-[#3B0A24] border border-[#D4AF37]/55 hover:bg-[#F3E5AB]/40 text-xs uppercase tracking-wider font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#7A1D49]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D4AF37]/25 flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-2 text-xs font-sans">
                <a
                  href={`tel:+${rsvp.whatsappNumber}`}
                  className="inline-flex items-center gap-1.5 text-[#3B0A24] hover:text-[#B45309] font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>{rsvp.phoneFormatted}</span>
                </a>
                <span className="text-stone-300">|</span>
                <a
                  href={`https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent("Hello! Could you please guide me with the directions to " + event.venueName + "?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#128C7E] hover:underline font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-[#25D366] text-[#25D366]" />
                  <span>WhatsApp Directions</span>
                </a>
              </div>
            </SideReveal>
          </div>
        </div>
      </Card3DTilt>
      </div>
    </section>
  );
}
