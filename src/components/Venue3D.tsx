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
    <section id="wedding-venue" className="relative w-full max-w-5xl mx-auto py-14 px-4 overflow-hidden">
      <SideReveal direction="left">
        <div className="text-center mb-8">
          <RoyalLotusCrest className="mb-2" />
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#9F1239] text-xs font-serif uppercase tracking-[0.25em] font-semibold mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
            <span>Ceremony Destination</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#4A0E2E] tracking-wider">
            Wedding Venue
          </h2>
          <ShimmerDivider className="my-3" />
        </div>
      </SideReveal>

      <Card3DTilt intensity={5} glare={false}>
        <div className="rounded-3xl bg-white border border-[#D4AF37]/50 shadow-[0_24px_60px_rgba(74,14,46,0.1)] p-5 sm:p-8 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* LEFT: ROYAL MUGHAL ARCH VENUE PHOTO FRAME */}
            <SideReveal direction="left" delay={0.1} className="md:col-span-6">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-t-[130px] rounded-b-2xl overflow-hidden shadow-[0_18px_40px_rgba(74,14,46,0.22)] border-2 border-[#D4AF37]/80 ring-4 ring-[#FDE68A]/30 group">
                <Image
                  src="/images/venue_palace.jpg"
                  alt={event.venueName}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-serif tracking-wider border border-white/35 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>{event.city} &bull; {event.venueName}</span>
                </div>
              </div>
            </SideReveal>

            {/* RIGHT: ARCHITECTURAL VENUE DETAILS & ACTIONS */}
            <SideReveal direction="right" delay={0.15} className="md:col-span-6 flex flex-col justify-center text-center md:text-left">
              <span className="font-serif text-[11px] uppercase tracking-[0.22em] text-[#B45309] font-bold mb-1">
                Join Us At
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#4A0E2E] tracking-wide">
                {event.venueName}
              </h3>

              <div className="flex items-start justify-center md:justify-start gap-2 text-sm text-stone-700 mt-3 font-medium leading-relaxed">
                <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-1" />
                <span>{event.venueAddress}</span>
              </div>

              <p className="font-cormorant italic text-base text-[#7A1D49] my-4 leading-relaxed">
                &ldquo;A cherished space in the heart of Ballygunge where two families unite in joy, song, and timeless blessings.&rdquo;
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <a
                  href={event.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#4A0E2E] via-[#6B1D45] to-[#4A0E2E] text-[#FDE68A] border border-[#D4AF37]/70 font-serif text-xs uppercase tracking-wider font-bold shadow-[0_8px_22px_rgba(74,14,46,0.3)] hover:brightness-110 active:scale-95 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions &rarr;</span>
                </a>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#FFF9FB] text-[#4A0E2E] border border-[#D4AF37]/50 hover:bg-[#FDF0F5] font-serif text-xs uppercase tracking-wider font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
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

              {/* Contact / Assistance Strip */}
              <div className="mt-5 pt-4 border-t border-[#D4AF37]/25 flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs font-serif">
                <a
                  href={`tel:+${rsvp.whatsappNumber}`}
                  className="inline-flex items-center gap-1.5 text-[#4A0E2E] hover:text-[#B45309] font-bold transition-colors"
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
                  <span>WhatsApp for Directions</span>
                </a>
              </div>
            </SideReveal>
          </div>
        </div>
      </Card3DTilt>
    </section>
  );
}
