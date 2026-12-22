"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME_CONTENT } from "@/content/home";
import type { renderPaper } from "./renderPaper";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  const hero = HOME_CONTENT.hero;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [available, setAvailable] = useState(false);
  const animation = useRef<ReturnType<typeof renderPaper>>(null);

  useEffect(() => {
    const el = canvas.current!;
    let disposed = false;
    const start = async () => {
      const { renderPaper } = await import("./renderPaper");
      if (disposed) return;
      animation.current = renderPaper(el);
      setAvailable(!!animation.current);
    };
    const lost = (event: Event) => {
      event.preventDefault();
      animation.current?.dispose();
      animation.current = null;
      setAvailable(false);
    };
    const init = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        init.disconnect();
        void start();
      }
    });
    init.observe(el);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", start);
    return () => {
      disposed = true;
      init.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", start);
      animation.current?.dispose();
    };
  }, []);

  return (
    <section className={styles.hero} aria-label="LISHARO Hero Showcase">
      <div className={styles.stage}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Print &amp; packaging studio</p>
          <h1>{hero.headlineLine1} <em>{hero.headlineLine2Italic}</em></h1>
          <p className={styles.note}>Bespoke stationery, fine print and luxury packaging, crafted in Bengaluru.</p>
          <div className={styles.links}>
            <Link href={hero.primaryCta.href}>{hero.primaryCta.label}<ArrowUpRight size={17}/></Link>
            <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}<ArrowRight size={17}/></Link>
          </div>
        </div>
        <div className={styles.art} aria-hidden="true">
          <canvas data-paper-source width={1} height={1} ref={canvas} className={available ? styles.live : undefined}/>
        </div>
      </div>
      <div className={styles.rail}>
        <a href="#studio"><ArrowDown size={16}/> Scroll to explore</a>
        <div>
          <span>Fig. 01</span> <i/> Paper in motion
        </div>
      </div>
    </section>
  );
}
