"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useIntro } from "./IntroContext";

const EXIT_DURATION_MS = 800;
const MOBILE_SRC = "/flameless-feast-intro-mobile.mp4?v=3";
const DESKTOP_SRC = "/flameless-feast-intro.mp4?v=3";

export function IntroVideo() {
  const { markIntroDone } = useIntro();
  const [mounted, setMounted] = useState(true);
  const [started, setStarted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [showUnmuteFallback, setShowUnmuteFallback] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const hasExitedRef = useRef(false);
  const currentSrcRef = useRef<string>("");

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

  // Lock scroll & focus Tap to Enter on mount
  useEffect(() => {
    lockScroll(true);
    enterBtnRef.current?.focus({ preventScroll: true });

    return () => {
      lockScroll(false);
    };
  }, [lockScroll]);

  // Select portrait vs landscape source on client & update on rotate/resize until started
  useEffect(() => {
    if (started || !mounted) return;

    const applySourceForViewport = () => {
      const video = videoRef.current;
      if (!video) return;
      const isPortrait = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
      const desiredSrc = isPortrait ? MOBILE_SRC : DESKTOP_SRC;
      if (currentSrcRef.current !== desiredSrc) {
        currentSrcRef.current = desiredSrc;
        video.src = desiredSrc;
        video.load();
      }
    };

    applySourceForViewport();

    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    mq.addEventListener("change", applySourceForViewport);
    window.addEventListener("resize", applySourceForViewport, { passive: true });
    window.addEventListener("orientationchange", applySourceForViewport);

    return () => {
      mq.removeEventListener("change", applySourceForViewport);
      window.removeEventListener("resize", applySourceForViewport);
      window.removeEventListener("orientationchange", applySourceForViewport);
    };
  }, [started, mounted]);

  const handleEnter = () => {
    const video = videoRef.current;
    if (!video) {
      triggerExit(true);
      return;
    }

    if (!currentSrcRef.current) {
      const isPortrait = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
      const desiredSrc = isPortrait ? MOBILE_SRC : DESKTOP_SRC;
      currentSrcRef.current = desiredSrc;
      video.src = desiredSrc;
      video.load();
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
      className={`fixed inset-0 z-50 flex h-screen h-[100dvh] w-screen items-center justify-center bg-emerald transition-opacity ease-out ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        transitionDuration: `${EXIT_DURATION_MS}ms`,
        paddingTop: "env(safe-area-inset-top)",
        paddingRight: "env(safe-area-inset-right)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
      }}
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

      {/* Video (source set dynamically by portrait/landscape matchMedia) */}
      <video
        ref={videoRef}
        playsInline
        preload="auto"
        onEnded={() => triggerExit(false)}
        onError={() => {
          if (started) triggerExit(true);
        }}
        className={started ? "h-full w-full object-cover" : "hidden"}
      />

      {/* Fallback unmute button if browser rejected unmuted play() */}
      {started && showUnmuteFallback && (
        <button
          type="button"
          onClick={handleUnmuteFallback}
          style={{
            bottom: "calc(1.5rem + env(safe-area-inset-bottom))",
            left: "calc(1.5rem + env(safe-area-inset-left))",
          }}
          className="font-heading fixed z-50 rounded-full border border-champagne bg-emerald/85 px-4 py-2 text-xs font-bold tracking-wider text-champagne backdrop-blur-md transition-colors hover:bg-jade hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
        >
          🔊 Tap for sound
        </button>
      )}
    </div>
  );
}
