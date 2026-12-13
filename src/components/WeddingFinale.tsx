"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUp, Check, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { GoldenDivider } from "./GoldenDivider";
import { SideReveal } from "./ScrollReveal";

/**
 * Illuminated Nighttime Palace Finale & Thank You Section.
 * Background sky (z-[1]) and lower palace skyline (z-[7]) frame the z-[5]
 * Grand Wedding Fireworks Finale behind the closing monogram and blessings.
 */
export function WeddingFinale() {
  const { couple, event, rsvp } = weddingConfig;
  const [linkCopied, setLinkCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShare = async () => {
    const shareData = {
      title: `${couple.fullName} | Wedding Invitation`,
      text: `You are cordially invited to the wedding celebration of ${couple.fullName} on ${event.weddingDate} at ${event.venueName}!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      }
    } catch {
      // User dismissed share
    }
  };

  return (
    <footer
      id="card-footer"
      className="relative w-full pt-20 pb-[max(6rem,calc(4.5rem+env(safe-area-inset-bottom)))] px-4 text-center overflow-x-clip text-[#FFF9E6]"
    >
      {/* Night Sky Layer (z-[1]) so z-[5] Fireworks Grand Finale displays clearly */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#29091C] via-[#1F0615] to-[#14030D]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 z-[11] bg-gradient-to-b from-[#3B0A24]/0 via-[#29091C]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Illuminated Udaipur Palace Horizon at Footer Base (z-[7] — above fireworks launch horizon) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 sm:h-64 z-[7] overflow-hidden opacity-70"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 35%, rgba(0,0,0,0.92) 70%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 35%, rgba(0,0,0,0.92) 70%, black 100%)",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/palace-night-hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14030D] via-[#1F0615]/55 to-transparent" />
      </div>

      <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] z-[12] bg-gradient-to-r from-transparent via-[#FDE68A]/55 to-transparent" />

      {/* Closing Content Strictly at z-[20] */}
      <div className="relative z-[20] max-w-xl mx-auto flex flex-col items-center">
        <SideReveal direction="up">
          <div className="w-[74px] h-[74px] mx-auto rounded-full bg-gradient-to-tr from-[#3B0A24] via-[#5D123A] to-[#3B0A24] border-2 border-[#FDE68A]/85 flex items-center justify-center shadow-[0_0_35px_rgba(212,175,55,0.38)] mb-6">
            <span className="font-serif text-xl font-bold tracking-widest text-[#FDE68A]">
              {couple.initials}
            </span>
          </div>

          <p className="font-sans text-[10px] uppercase tracking-[0.34em] text-[#FDE68A]/85 mb-2">
            With Love &amp; Gratitude
          </p>

          <p className="font-cormorant italic text-2xl sm:text-3xl md:text-4xl text-[#FFF9E6] font-normal leading-relaxed mb-2 drop-shadow">
            &ldquo;Two souls with but a single thought, two hearts that beat as one.&rdquo;
          </p>
        </SideReveal>

        <GoldenDivider variant="dark" className="my-4" />

        <SideReveal direction="up" delay={0.1}>
          <p className="font-serif text-xs sm:text-sm font-medium uppercase tracking-[0.26em] text-[#FDE68A] mb-6">
            {couple.fullName} &bull; 18 January 2027 &bull; {event.city}
          </p>
        </SideReveal>

        {/* Action Shortcuts (WhatsApp, Call, Maps, Share) */}
        <div className="flex items-center justify-center gap-3.5 mb-7">
          <a
            href={`https://wa.me/${rsvp.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-[#29091C]/80 hover:bg-[#25D366] text-[#FDE68A] hover:text-white border border-[#FDE68A]/45 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
            aria-label="WhatsApp RSVP"
            title="Message on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <a
            href={`tel:+${rsvp.whatsappNumber}`}
            className="w-11 h-11 rounded-full bg-[#29091C]/80 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/45 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
            aria-label="Call Family Contact"
            title={`Call ${rsvp.phoneFormatted}`}
          >
            <Phone className="w-4 h-4" />
          </a>

          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-[#29091C]/80 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/45 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm"
            aria-label="Venue Google Maps"
            title="Open Venue in Maps"
          >
            <MapPin className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="w-11 h-11 rounded-full bg-[#29091C]/80 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/45 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm cursor-pointer"
            aria-label="Share Invitation"
            title="Share Invitation Link"
          >
            {linkCopied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-[#FDE68A]/40 text-[#FFF9E6]/90 font-sans text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#FDE68A]" />
          <span>Back to Top</span>
        </button>

        <p className="mt-6 font-sans text-[10px] uppercase tracking-[0.26em] text-[#FDE68A]/65">
          {couple.hashtag} &bull; We Look Forward To Celebrating With You
        </p>
      </div>
    </footer>
  );
}
