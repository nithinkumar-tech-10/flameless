"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useIntro } from "./IntroContext";

const EXIT_DURATION_MS = 800;

export function IntroVideo() {
  const { markIntroDone } = useIntro();
  const [mounted, setMounted] = useState(true);
  const [started, setStarted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [showUnmuteFallback, setShowUnmuteFallback] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const hasExitedRef = useRef(false);

  const lockScroll = useCallback((lock: boolean) => {
    const val = lock ? "hidden" : "";
    document.documentElement.style.overflow = val;
    document.body.style.overflow = val;
  }, []);

  const releaseVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.pause();
      while (video.firstChild) {
        video.removeChild(video.firstChild);
      }
      video.removeAttribute("src");
      video.load();
    } catch {
      // Ignore cleanup errors
    }
  }, []);

  const triggerExit = useCallback(
    (immediate = false) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      markIntroDone();

      if (immediate) {
        releaseVideo();
        lockScroll(false);
        setMounted(false);
        return;
      }

      setExiting(true);
      setTimeout(() => {
        releaseVideo();
        lockScroll(false);
        setMounted(false);
      }, EXIT_DURATION_MS);
    },
    [lockScroll, markIntroDone, releaseVideo]
  );

  useEffect(() => {
    lockScroll(true);
    enterBtnRef.current?.focus({ preventScroll: true });

    return () => {
      lockScroll(false);
    };
  }, [lockScroll]);

  const handleEnter = () => {
    const video = videoRef.current;
    if (!video) {
      triggerExit(true);
      return;
    }

    // Must run synchronously inside the user gesture
    video.muted = false;
    video.volume = 1;
    setStarted(true);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        video.muted = true;
        setShowUnmuteFallback(true);
        const retryPromise = video.play();
        if (retryPromise && typeof retryPromise.catch === "function") {
          retryPromise.catch(() => {
            triggerExit(true);
          });
        }
      });
    }
  };

  const handleUnmuteFallback = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    setShowUnmuteFallback(false);
  };

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-emerald transition-opacity ease-out ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${EXIT_DURATION_MS}ms` }}
    >
      {/* Start Screen */}
      {!started && (
        <div className="flex flex-col items-center gap-4 px-6 text-center">
          <button
            ref={enterBtnRef}
            type="button"
            onClick={handleEnter}
            className="font-heading rounded-2xl border-[1.5px] border-champagne bg-emerald px-10 py-5 text-2xl font-bold tracking-[0.2em] text-champagne shadow-champagne-glow transition-all duration-300 hover:border-jade hover:bg-jade hover:text-cream hover:shadow-jade-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade sm:px-12 sm:py-6 sm:text-3xl"
          >
            TAP TO ENTER
          </button>
          <p className="text-xs tracking-wider text-cream/65 sm:text-sm">
            🔊 Sound on for the best experience
          </p>
        </div>
      )}

      {/* Video (no muted attribute, no autoPlay; plays on user gesture) */}
      <video
        ref={videoRef}
        playsInline
        preload="auto"
        onEnded={() => triggerExit(false)}
        onError={() => triggerExit(true)}
        className={started ? "h-full w-full object-cover" : "hidden"}
      >
        <source
          src="/flameless-feast-intro.mp4?v=3"
          type="video/mp4"
          onError={() => triggerExit(true)}
        />
      </video>

      {/* Fallback unmute button if browser rejected unmuted play() */}
      {started && showUnmuteFallback && (
        <button
          type="button"
          onClick={handleUnmuteFallback}
          className="font-heading fixed bottom-6 left-6 z-50 rounded-full border border-champagne bg-emerald/85 px-4 py-2 text-xs font-bold tracking-wider text-champagne backdrop-blur-md transition-colors hover:bg-jade hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
        >
          🔊 Tap for sound
        </button>
      )}
    </div>
  );
}
