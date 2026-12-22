"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SmoothScrollProvider() {
  const home = usePathname() === "/";
  useEffect(() => {
    if (home) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    import("lenis").then(({default: Lenis}) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.1,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      let frame = 0;
      let last = 0;
      let time = 0;
      function tick(now: number) {
        frame = 0;
        if (document.hidden) return;
        time += Math.min(50, now-last);
        last = now;
        lenis.raf(time);
        if (lenis.isScrolling === "smooth") frame = requestAnimationFrame(tick);
      }
      function wake() {
        if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
      }
      window.addEventListener("wheel", wake, { passive: true });
      document.addEventListener("visibilitychange", wake);
      stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("wheel", wake);
        document.removeEventListener("visibilitychange", wake);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [home]);

  return null;
}

