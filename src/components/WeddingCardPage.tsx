"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Film, ArrowUp, MessageCircle, Sparkles, Share2, Check, MapPin, Phone, Heart, Loader2 } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { GoldenParticles } from "./GoldenParticles";
import { BackgroundMusic } from "./BackgroundMusic";
import { HeroLuxury3D } from "./HeroLuxury3D";
// import { LoveStory3D } from "./LoveStory3D";
import { WeddingEvents3D } from "./WeddingEvents3D";
import { ScratchCardDate } from "./ScratchCardDate";
import { Venue3D } from "./Venue3D";
import { RsvpEnvelope3D } from "./RsvpEnvelope3D";
// import { Gallery3D } from "./Gallery3D";
import { WardrobePlanner3D } from "./WardrobePlanner3D";
import { CardImageGallery } from "./CardImageGallery";
import { ShimmerDivider, RoyalLotusCrest, RoyalSectionSeparator } from "./RoyalOrnaments";
import { SideReveal, GoldScrollProgressBar } from "./ScrollReveal";

export function WeddingCardPage() {
  const router = useRouter();
  const { couple, event, shloka, family } = weddingConfig;
  const [linkCopied, setLinkCopied] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [openingVideo, setOpeningVideo] = useState(false);

  useEffect(() => {
    router.prefetch("/video");

    const onScroll = () => {
      setShowStickyNav(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [router]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShareInvitation = async () => {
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
      // User cancelled share dialog
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFF9FB] text-[#2C061A] selection:bg-[#FDE68A] selection:text-[#4A0E2E] overflow-x-hidden font-sans">
      
      {/* GOLDEN SCROLL PROGRESS BAR */}
      <GoldScrollProgressBar />

      {/* 3D FLOATING GOLDEN AMBIENT STARDUST */}
      <GoldenParticles density={28} />

      {/* AUTOPLAYING ROYAL WEDDING BACKGROUND MUSIC */}
      <BackgroundMusic />

      {/* STICKY FLOATING NAVIGATION BAR (Reveals smoothly when scrolling below Hero) */}
      <AnimatePresence>
        {showStickyNav && (
          <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.28 }}
            aria-label="Quick navigation"
            className="fixed top-3 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
          >
            <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#2B081B]/90 backdrop-blur-xl border border-[#D4AF37]/50 shadow-[0_10px_30px_rgba(0,0,0,0.28)] text-[#FFF9E6] max-w-full overflow-x-auto no-scrollbar">
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#FDE68A] font-serif text-[11px] font-bold tracking-wider shrink-0 cursor-pointer"
                title="Back to Top"
              >
                <span>{couple.bride[0]}</span>
                <Heart className="w-2.5 h-2.5 fill-[#F43F5E] text-[#F43F5E]" />
                <span>{couple.groom[0]}</span>
              </button>
              {[
                { label: "Events", href: "#wedding-events" },
                { label: "Date", href: "#scratch-date" },
                { label: "Venue", href: "#wedding-venue" },
                { label: "RSVP", href: "#rsvp-section" },
                { label: "Attire", href: "#wardrobe-planner" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-[#FDE68A] font-serif text-[11px] uppercase tracking-wider transition-colors shrink-0"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/video"
                onClick={() => setOpeningVideo(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#2C061A] font-serif text-[11px] uppercase tracking-wider font-bold hover:brightness-110 transition-all shrink-0"
              >
                {openingVideo ? <Loader2 className="w-3 h-3 animate-spin" /> : <Film className="w-3 h-3" />}
                <span>{openingVideo ? "..." : "Video"}</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <HeroLuxury3D />

      {/* AUSPICIOUS GANESH INVOCATION & FAMILY INVITATION PLAQUE */}
      <section id="ganesh-invocation" className="relative py-12 px-4 text-center max-w-3xl mx-auto overflow-hidden">
        <SideReveal direction="up" distance={36}>
          <div className="relative p-7 sm:p-10 rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-white to-[#FFF4F8] border-2 border-[#D4AF37]/50 ring-4 ring-[#FDE68A]/20 shadow-[0_22px_55px_rgba(74,14,46,0.1)] overflow-hidden">
            {/* Subtle Top & Bottom Hairline Gold Accent */}
            <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            <div className="absolute inset-x-10 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

            <RoyalLotusCrest className="mb-3" />

            <div className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-[#4A0E2E] text-[#FDE68A] text-xs font-serif uppercase tracking-widest font-bold mb-4 shadow-sm">
              <span>🕉️</span>
              <span className="tracking-[0.22em]">{shloka.sanskritTop}</span>
            </div>

            <p className="font-serif text-sm sm:text-base text-[#7A1D49] leading-relaxed whitespace-pre-line font-semibold max-w-lg mx-auto">
              {shloka.sanskritMain}
            </p>

            <ShimmerDivider className="my-5" />

            {/* Parents & Family Inviters Grid (Slides from Left & Right) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto text-center">
              <SideReveal direction="left" delay={0.1}>
                <div className="h-full p-4 rounded-2xl bg-gradient-to-br from-[#FFF9FB] to-white border border-[#D4AF37]/35 shadow-sm">
                  <span className="block font-serif text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-bold mb-1">
                    Bride&apos;s Parents
                  </span>
                  <span className="font-serif text-xs sm:text-sm font-semibold text-[#4A0E2E]">
                    D/o {family.brideParents}
                  </span>
                </div>
              </SideReveal>
              <SideReveal direction="right" delay={0.15}>
                <div className="h-full p-4 rounded-2xl bg-gradient-to-bl from-[#FFF9FB] to-white border border-[#D4AF37]/35 shadow-sm">
                  <span className="block font-serif text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-bold mb-1">
                    Groom&apos;s Parents
                  </span>
                  <span className="font-serif text-xs sm:text-sm font-semibold text-[#4A0E2E]">
                    S/o {family.groomParents}
                  </span>
                </div>
              </SideReveal>
            </div>

            {family.specialBlessing && (
              <SideReveal direction="up" delay={0.2}>
                <div className="mt-5 pt-3 border-t border-[#D4AF37]/20">
                  <span className="block font-cormorant italic text-sm text-[#7A1D49]">
                    With the loving blessings of
                  </span>
                  <span className="font-serif text-xs sm:text-sm font-bold text-[#4A0E2E] tracking-wide">
                    {family.specialBlessing}
                  </span>
                </div>
              </SideReveal>
            )}
          </div>
        </SideReveal>
      </section>

      <RoyalSectionSeparator />

      {/* 2. OUR LOVE STORY (3D POLAROIDS WITH INTERACTIVE DEPTH) */}
      {/* <LoveStory3D /> */}

      {/* 3. WEDDING EVENTS (3D GLASS CEREMONIAL CARDS) */}
      <WeddingEvents3D />

      <RoyalSectionSeparator />

      {/* 4. INTERACTIVE SCRATCH CARD DATE REVEAL */}
      <section id="scratch-date" className="relative py-12 bg-gradient-to-b from-[#FFF9FB] via-[#FCEFF4]/70 to-[#FFF9FB] overflow-hidden">
        <SideReveal direction="left">
          <div className="text-center mb-4 px-4">
            <RoyalLotusCrest className="mb-2" />
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#4A0E2E] mb-2 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-serif text-[11px] uppercase tracking-[0.22em] font-bold">
                Special Moment
              </span>
            </div>
            <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-[#4A0E2E] uppercase tracking-wider">
              Reveal The Marriage Date
            </h2>
            <p className="font-cormorant italic text-sm md:text-base text-[#7A1D49] mt-1">
              Gently scratch the golden foil to uncover our auspicious muhurat.
            </p>
          </div>
        </SideReveal>

        {/* 3D Scratch Card (Slides in from Right) */}
        <SideReveal direction="right" delay={0.1}>
          <ScratchCardDate />
        </SideReveal>
      </section>

      {/* 5. WEDDING VENUE (3D ARCHED PALACE CARD) */}
      <Venue3D />

      {/* 6. WILL YOU BE THERE? (HIGH-CONTRAST ROYAL PLUM RSVP BAND) */}
      <RsvpEnvelope3D />

      {/* 7. OUR GALLERY (3D ROUNDED PHOTO CARDS WITH LIGHTBOX) */}
      {/* <Gallery3D /> */}

      {/* 8. WARDROBE PLANNER SECTION */}
      <WardrobePlanner3D />

      {/* 9. PRINTED INVITATION CARD VIEWER */}
      <CardImageGallery />

      {/* 10. LUXURY EDITORIAL FOOTER */}
      <footer className="relative w-full bg-gradient-to-b from-[#2B081B] via-[#1F0615] to-[#14030D] text-[#FFF9E6] pt-14 pb-20 px-4 text-center border-t border-[#D4AF37]/40 overflow-hidden">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#FDE68A]/70 to-transparent" />
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-48 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
          <SideReveal direction="left">
            {/* Couple Initials Crest */}
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-[#3B0A24] to-[#5D123A] border border-[#FDE68A]/70 flex items-center justify-center shadow-[0_8px_25px_rgba(212,175,55,0.28)] mb-5">
              <span className="font-serif text-lg font-bold tracking-widest text-[#FDE68A]">
                {couple.initials}
              </span>
            </div>

            <p className="font-cormorant italic text-2xl sm:text-3xl text-[#FDE68A] font-medium leading-relaxed mb-2">
              &ldquo;Two souls with but a single thought, two hearts that beat as one.&rdquo;
            </p>
          </SideReveal>

          <SideReveal direction="right" delay={0.1}>
            <p className="font-serif text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-white/85 mb-5">
              {couple.fullName} &bull; {event.weddingDate} &bull; {event.city}
            </p>
          </SideReveal>

          {/* Action Shortcuts (WhatsApp, Call, Maps, Share) */}
          <div className="flex items-center justify-center gap-3 my-3">
            <a
              href={`https://wa.me/${weddingConfig.rsvp.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-[#FDE68A] hover:text-white border border-[#FDE68A]/40 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1"
              aria-label="WhatsApp RSVP"
              title="Message on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href={`tel:+${weddingConfig.rsvp.whatsappNumber}`}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/40 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1"
              aria-label="Call Family Contact"
              title={`Call ${weddingConfig.rsvp.phoneFormatted}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/40 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1"
              aria-label="Venue Google Maps"
              title="Open Venue in Maps"
            >
              <MapPin className="w-4 h-4" />
            </a>

            <button
              onClick={handleShareInvitation}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] text-[#FDE68A] hover:text-[#2C061A] border border-[#FDE68A]/40 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              aria-label="Share Wedding Invitation"
              title={linkCopied ? "Link Copied!" : "Share Invitation"}
            >
              {linkCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

          <div className="mt-3 inline-block px-5 py-1.5 rounded-full bg-white/10 border border-[#FDE68A]/50 text-xs font-serif tracking-[0.22em] text-[#FDE68A] font-bold">
            {couple.hashtag}
          </div>

          <div className="mt-6">
            <Link
              href="/video"
              onClick={() => setOpeningVideo(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FDE68A] to-[#D4AF37] text-[#2C061A] font-serif text-xs uppercase tracking-wider font-bold shadow-[0_6px_25px_rgba(212,175,55,0.35)] hover:brightness-110 transition-all active:scale-95 transform hover:-translate-y-0.5"
            >
              {openingVideo ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Film className="w-3.5 h-3.5" />}
              <span>{openingVideo ? "Opening Video..." : "Watch Video Invitation →"}</span>
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            className="mt-8 flex items-center gap-1.5 text-[11px] font-serif uppercase tracking-widest text-white/60 hover:text-[#FDE68A] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
