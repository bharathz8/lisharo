"use client";

import { useEffect, useRef } from "react";

export function PrintObject({ kind }: { kind: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const book = kind === "chronicle" || kind === "editorial-prints";

  useEffect(() => {
    const el = scene.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const scroll = () => {
      const progress = motion.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / innerHeight));
      el.style.setProperty("--turn", String(progress));
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    motion.addEventListener("change", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      motion.removeEventListener("change", scroll);
    };
  }, []);

  return (
    <div ref={scene} className={"print-scene " + kind} aria-hidden="true"
      onPointerMove={e => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", String((e.clientX-box.left)/box.width-.5));
        e.currentTarget.style.setProperty("--y", String((e.clientY-box.top)/box.height-.5));
      }}
      onPointerLeave={e => {
        e.currentTarget.style.setProperty("--x","0");
        e.currentTarget.style.setProperty("--y","0");
      }}>
      <div className="print-shadow" />
      <div className="print-orbit">
        {book ? (
          <div className="volume">
            <div className="leaf"><span>{kind === "chronicle" ? "I. Before Ink" : "L"}</span></div>
            <div className="binding"><div className="endpaper" /></div>
          </div>
        ) : (
          <div className="edition">
            <div className="sheet base"><b>L</b></div>
            <div className="sheet middle" />
            <div className="sheet face">{kind === "premium-packaging" && <i />}</div>
          </div>
        )}
      </div>
    </div>
  );
}
