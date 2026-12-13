"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Film, Heart, Loader2, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";
import { MusicProvider, MusicController } from "./MusicController";
import { RoyalOpeningIntro, INTRO_SESSION_KEY } from "./RoyalOpeningIntro";
import { WeddingHero } from "./WeddingHero";
import { WeddingCountdown } from "./WeddingCountdown";
import { CinematicFireworks } from "./CinematicFireworks";
import { RosePetals } from "./RosePetals";
import { GoldenDivider } from "./GoldenDivider";
// import { LoveStory3D } from "./LoveStory3D";
import { WeddingEvents } from "./WeddingEvents";
import { ScratchCardDate } from "./ScratchCardDate";
import { Venue3D } from "./Venue3D";
import { RsvpEnvelope3D } from "./RsvpEnvelope3D";
// import { Gallery3D } from "./Gallery3D";
import { WardrobePlanner3D } from "./WardrobePlanner3D";
import { CardImageGallery } from "./CardImageGallery";
import { WeddingFinale } from "./WeddingFinale";
import { RoyalLotusCrest, RoyalTempleBellsBanner } from "./RoyalOrnaments";
import { GoldScrollProgressBar, SideReveal } from "./ScrollReveal";

/**
 * Root client page orchestrating the Rajasthani Royal Palace Wedding Experience
 * for Arpita & Manish (#ManniKiMini).
 */
export function WeddingCardPage() {
  const router = useRouter();
  const { couple, shloka, family } = weddingConfig;

  const [showIntro, setShowIntro] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(true);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [openingVideo, setOpeningVideo] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  const coupleIntroRef = useRef<HTMLElement | null>(null);
  const introPetalsFiredRef = useRef(false);

  // Check session & reduced-motion synchronously before first paint so first-time guests
  // see the velvet monogram entrance without flicker and returning guests are never delayed.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShowIntro(false);
      setHeroRevealed(true);
      return;
    }

    try {
      const alreadySeen = sessionStorage.getItem(INTRO_SESSION_KEY);
      if (!alreadySeen) {
        setShowIntro(true);
        setHeroRevealed(false);
      } else {
        setShowIntro(false);
        setHeroRevealed(true);
        // Launch subtle welcome fireworks on repeat visit inside the session
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("royal:firework-burst", { detail: { type: "heroPair" } })
          );
        }, 450);
      }
    } catch {
      setShowIntro(false);
      setHeroRevealed(true);
    }
  }, []);

  useEffect(() => {
    router.prefetch("/video");

    const onScroll = () => {
      setShowStickyNav(window.scrollY > window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [router]);

  // Brief romantic rose-petal shower once when reaching the Couple Introduction section
  useEffect(() => {
    const el = coupleIntroRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !introPetalsFiredRef.current) {
          introPetalsFiredRef.current = true;
          window.dispatchEvent(
            new CustomEvent("royal:rose-petals", { detail: { count: 12 } })
          );
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MusicProvider>
      <div className="relative min-h-screen bg-[#1F0615] text-[#FFF9E6] selection:bg-[#FDE68A] selection:text-[#3B0A24] overflow-x-clip font-sans">
        {/* TOP METALLIC GOLD READING PROGRESS BAR */}
        <GoldScrollProgressBar />

        {/* CINEMATIC ROYAL ENTRANCE (PLAYS ONCE PER BROWSING SESSION) */}
        {showIntro && (
          <RoyalOpeningIntro
            onCurtainOpening={() => setHeroRevealed(true)}
            onComplete={() => {
              setHeroRevealed(true);
              setShowIntro(false);
            }}
          />
        )}

        {/* REALISTIC SCROLL-TRIGGERED ROYAL FIREWORKS CANVAS (z-[5]) */}
        <CinematicFireworks quiet={isScratching} startPaused={showIntro} />

        {/* TIMED LIMITED ROSE PETAL SHOWER (z-[15], NEVER CONTINUOUS) */}
        <RosePetals />

        {/* PERSISTENT FLOATING MUSIC CONTROLLER */}
        <MusicController />

        {/* STICKY FLOATING NAVIGATION BAR BELOW HERO */}
        <AnimatePresence>
          {showStickyNav && (
            <motion.nav
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.28 }}
              aria-label="Quick navigation"
              className="fixed top-[max(0.75rem,env(safe-area-inset-top))] inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
            >
              <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#1F0615]/92 backdrop-blur-xl border border-[#D4AF37]/55 shadow-[0_10px_30px_rgba(0,0,0,0.4)] text-[#FFF9E6] max-w-full overflow-x-auto no-scrollbar font-sans">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#FDE68A] font-serif text-[11px] font-bold tracking-wider shrink-0 cursor-pointer"
                  title="Back to Top"
                >
                  <span>{couple.bride[0]}</span>
                  <Heart className="w-2.5 h-2.5 fill-[#D4AF37] text-[#FDE68A]" />
                  <span>{couple.groom[0]}</span>
                </button>
                {[
                  { label: "Blessings", href: "#couple-intro" },
                  { label: "Events", href: "#wedding-events" },
                  { label: "Date", href: "#scratch-date" },
                  { label: "Venue", href: "#wedding-venue" },
                  { label: "RSVP", href: "#rsvp-section" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-[#FDE68A] text-[11px] uppercase tracking-wider font-medium transition-colors shrink-0"
                  >
                    {link.label}
                  </a>
                ))}
                <Link
                  href="/video"
                  onClick={() => setOpeningVideo(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#D4AF37] text-[#3B0A24] text-[11px] uppercase tracking-wider font-bold hover:brightness-110 transition-all shrink-0"
                >
                  {openingVideo ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Film className="w-3 h-3" />
                  )}
                  <span>{openingVideo ? "..." : "Video"}</span>
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Note: <main> intentionally omits z-index so fixed z-[5] fireworks
            cleanly interleave behind Hero palace z-[7] and z-[20] foreground cards. */}
        <main className="relative">
          {/* 1. ROYAL UDAIPUR PALACE HERO */}
          <WeddingHero revealActive={heroRevealed} />

          {/* 2. EDITORIAL ROYAL COUNTDOWN (IST TIMEZONE) */}
          <WeddingCountdown />

          {/* 3. COUPLE INTRODUCTION & FAMILY BLESSINGS (SOFT IVORY PARCHMENT) */}
          <section
            ref={coupleIntroRef}
            id="couple-intro"
            className="relative w-full py-16 sm:py-20 px-4 text-center overflow-x-clip text-[#2C061A]"
          >
            <div
              className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9FB] to-[#FFF7E6]"
              aria-hidden="true"
            />
            <div className="relative z-[20] max-w-3xl mx-auto">
              <SideReveal direction="up" distance={32}>
                <div className="relative pt-3 p-7 sm:p-11 rounded-3xl bg-white/95 border-2 border-[#D4AF37]/50 ring-4 ring-[#FDE68A]/25 shadow-[0_22px_55px_rgba(74,14,46,0.09)] overflow-hidden">
                  <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                  <div className="absolute inset-x-10 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

                  <RoyalTempleBellsBanner className="-mt-2 mb-1" />
                  <RoyalLotusCrest className="mb-3 -mt-4" />

                  <div className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-[#3B0A24] text-[#FDE68A] text-xs font-serif uppercase tracking-widest font-bold mb-4 shadow-sm">
                    <span>🕉️</span>
                    <span className="tracking-[0.22em]">{shloka.sanskritTop}</span>
                  </div>

                  <p className="font-serif text-sm sm:text-base text-[#4A0E2E] leading-relaxed whitespace-pre-line font-semibold max-w-lg mx-auto">
                    {shloka.sanskritMain}
                  </p>

                  <p className="font-cormorant italic text-base text-[#7A1D49] max-w-md mx-auto mt-2">
                    {shloka.translation}
                  </p>

                  <GoldenDivider variant="light" className="my-5" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto text-center">
                    <SideReveal direction="left" delay={0.1}>
                      <div className="h-full p-4 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/35 shadow-sm">
                        <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-bold mb-1">
                          Bride&apos;s Parents
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-bold text-[#3B0A24]">
                          D/o {family.brideParents}
                        </span>
                      </div>
                    </SideReveal>
                    <SideReveal direction="right" delay={0.15}>
                      <div className="h-full p-4 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/35 shadow-sm">
                        <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#B45309] font-bold mb-1">
                          Groom&apos;s Parents
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-bold text-[#3B0A24]">
                          S/o {family.groomParents}
                        </span>
                      </div>
                    </SideReveal>
                  </div>

                  {family.specialBlessing && (
                    <SideReveal direction="up" delay={0.2}>
                      <div className="mt-5 pt-3 border-t border-[#D4AF37]/25">
                        <span className="block font-cormorant italic text-base text-[#7A1D49]">
                          With the loving blessings of
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-bold text-[#3B0A24] tracking-wide">
                          {family.specialBlessing}
                        </span>
                      </div>
                    </SideReveal>
                  )}
                </div>
              </SideReveal>
            </div>
          </section>

          {/* 4. INTERACTIVE GOLDEN FOIL SCRATCH DATE REVEAL */}
          <section
            id="scratch-date"
            className="relative z-[10] py-12 sm:py-16 bg-gradient-to-b from-[#FFF7E6] via-[#FFF9FB] to-[#FFFDF9] overflow-x-clip text-[#2C061A]"
          >
            <SideReveal direction="up">
              <div className="text-center mb-4 px-4">
                <RoyalLotusCrest className="mb-2" />
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4A0E2E]/10 border border-[#D4AF37]/50 text-[#4A0E2E] mb-2 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="font-sans text-[11px] uppercase tracking-[0.22em] font-bold">
                    Special Moment
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#4A0E2E] uppercase tracking-wider">
                  Reveal The Marriage Date
                </h2>
                <p className="font-cormorant italic text-base md:text-lg text-[#7A1D49] mt-1">
                  Gently scratch the golden foil to uncover our auspicious muhurat.
                </p>
              </div>
            </SideReveal>

            <SideReveal direction="up" delay={0.1}>
              <ScratchCardDate onScratchActiveChange={setIsScratching} />
            </SideReveal>
          </section>

          {/* OUR LOVE STORY (Kept commented as previously requested) */}
          {/* <LoveStory3D /> */}

          {/* 5. WEDDING EVENTS (SANGEET PLUM, HALDI MARIGOLD, WEDDING MANDAP) */}
          <WeddingEvents />

          {/* 6. WEDDING VENUE (CHAMPAGNE PARCHMENT) */}
          <Venue3D />

          {/* 7. WILL YOU BE THERE? (DARK ROYAL PLUM RSVP & WISHES) */}
          <RsvpEnvelope3D />

          {/* OUR GALLERY (Kept commented as previously requested) */}
          {/* <Gallery3D /> */}

          {/* 8. WARDROBE PLANNER */}
          <WardrobePlanner3D />

          {/* 9. ORIGINAL PRINTED INVITATION GALLERY */}
          <CardImageGallery />

          {/* 10. ILLUMINATED NIGHTTIME PALACE FINALE & THANK YOU */}
          <WeddingFinale />
        </main>
      </div>
    </MusicProvider>
  );
}
