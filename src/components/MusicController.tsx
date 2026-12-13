"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { weddingConfig } from "@/config/weddingConfig";

interface MusicContextValue {
  isPlaying: boolean;
  needsGesture: boolean;
  togglePlay: () => void;
}

const MusicContext = createContext<MusicContextValue>({
  isPlaying: false,
  needsGesture: false,
  togglePlay: () => {},
});

export function useWeddingMusic() {
  return useContext(MusicContext);
}

/**
 * Provides a single shared HTMLAudioElement with graceful autoplay unlock
 * on the guest's first interaction and clean tab visibility resume.
 */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const userPausedRef = useRef(false);

  const musicSrc = weddingConfig.media?.musicSrc || "/music/music.mp3";

  const playWithSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;

    audio.muted = false;
    audio.volume = 0.78;
    const promise = audio.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => {
          audio.muted = true;
          audio.play().catch(() => {});
          setIsPlaying(false);
          setNeedsGesture(true);
        });
    }
  }, []);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      userPausedRef.current = true;
      pauseAudio();
    } else {
      userPausedRef.current = false;
      playWithSound();
    }
  }, [isPlaying, pauseAudio, playWithSound]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const gestureEvents = ["click", "touchstart", "pointerdown", "keydown"];
    let unlocked = false;

    const removeListeners = () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, handleUserGesture, true);
        document.removeEventListener(evt, handleUserGesture, true);
      });
    };

    const handleUserGesture = () => {
      if (unlocked || userPausedRef.current) return;
      const el = audioRef.current;
      if (!el) return;
      el.preload = "auto";
      el.muted = false;
      el.volume = 0.78;
      el.play()
        .then(() => {
          unlocked = true;
          setIsPlaying(true);
          setNeedsGesture(false);
          removeListeners();
        })
        .catch(() => {});
    };

    playWithSound();

    gestureEvents.forEach((evt) => {
      window.addEventListener(evt, handleUserGesture, {
        capture: true,
        passive: true,
      });
      document.addEventListener(evt, handleUserGesture, {
        capture: true,
        passive: true,
      });
    });

    const handleVisibility = () => {
      if (document.visibilityState === "visible" && !userPausedRef.current) {
        audioRef.current?.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      removeListeners();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [playWithSound]);

  return (
    <MusicContext.Provider value={{ isPlaying, needsGesture, togglePlay }}>
      <audio
        ref={audioRef}
        src={musicSrc}
        autoPlay
        loop
        preload="metadata"
        playsInline
        onPlay={() => {
          if (!audioRef.current?.muted) setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
      />
      {children}
    </MusicContext.Provider>
  );
}

/**
 * Minimal Top-Right Royal Golden Speaker & Sound Wave Control
 */
export function HeroMusicButton({ className = "" }: { className?: string }) {
  const { isPlaying, togglePlay } = useWeddingMusic();

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
      title={isPlaying ? "Mute wedding music" : "Play wedding music"}
      className={`group inline-flex items-center gap-2 rounded-full px-3 py-2 text-[#FDE68A] hover:text-[#FFF9E6] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A]/80 cursor-pointer ${className}`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform group-hover:scale-110" />
          <span className="flex items-end gap-[2.5px] h-3" aria-hidden="true">
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-1" />
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-2" />
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-3" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px] opacity-85 group-hover:opacity-100 transition-opacity" />
          <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#FDE68A]/90">
            Music
          </span>
        </>
      )}
    </button>
  );
}

/**
 * Discreet Floating Controller shown gracefully once scrolled below the Hero
 * so Hero CTAs remain clean and unobstructed on small mobile viewports.
 */
export function MusicController() {
  const { isPlaying, needsGesture, togglePlay } = useWeddingMusic();
  const { couple } = weddingConfig;
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.58);
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  if (!pastHero) return null;

  return (
    <>
      {needsGesture && !isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          className="fixed bottom-[max(4.75rem,calc(3.75rem+env(safe-area-inset-bottom)))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#29091C]/95 border border-[#D4AF37]/70 text-[#FDE68A] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md text-[11px] font-sans tracking-wider uppercase hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          <Music className="w-3.5 h-3.5" />
          <span>Tap for Music</span>
        </button>
      )}

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-full border backdrop-blur-xl shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A] active:scale-95 cursor-pointer ${
          isPlaying
            ? "bg-[#29091C]/90 border-[#D4AF37]/75 text-[#FDE68A]"
            : "bg-[#1F0615]/85 border-[#D4AF37]/40 text-[#FFF9E6]/85 hover:border-[#FDE68A]"
        }`}
      >
        <span className="w-6 h-6 rounded-full border border-[#FDE68A]/70 bg-[#3B0A24] flex items-center justify-center font-serif text-[9px] font-bold tracking-wider text-[#FDE68A]">
          {couple.initials}
        </span>

        {isPlaying ? (
          <span className="flex items-end gap-[2.5px] h-3 pr-0.5" aria-hidden="true">
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-1" />
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-2" />
            <span className="w-[2px] rounded-full bg-[#FDE68A] animate-eq-3" />
          </span>
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#FDE68A]/75" />
        )}
      </button>
    </>
  );
}
