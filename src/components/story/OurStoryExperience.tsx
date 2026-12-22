"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowUp, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { STORY_CHAPTERS, FOUNDER_STORY_CONFIG as founder, LISHARO_BIRTH_CONFIG as studio } from "@/content/story";
import { playTurn } from "./sound";
import styles from "./Story.module.css";

const chapters = [
  { id: "cover", number: "00", title: "The Art of Print", era: "", narrative: [], visualMotif: "cover" },
  ...STORY_CHAPTERS,
  { id: "founder-story", number: founder.chapterNumber, title: founder.title, era: "The studio", visualMotif: "corporate-stationery",
    narrative: founder.isPlaceholder ? [
      "What makes a piece of paper worth keeping?",
      "Think of a wedding invitation tucked between the pages of a favourite book. Years later, a thumb still finds the faint ridge of a pressed letter. That small, lasting connection is what guides our work."
    ] : [founder.founderName, ...founder.milestones.map(m => m.content)] },
  { id: "birth-of-lisharo", number: studio.chapterNumber, title: studio.title, era: studio.isPlaceholder ? "Bengaluru, India" : studio.establishmentYear, visualMotif: "business-cards",
    narrative: studio.isPlaceholder ? [
      "In Bengaluru, the story of print continues at LISHARO. Our studio brings fine stationery, books and packaging under one roof.",
      "A project starts with the weight and grain of a sheet. It ends with a final check of the colour, the fold and the way the light catches the finish."
    ] : [studio.overview] },
  { id: "next-chapter", number: "09", title: "The Next Chapter", era: "", narrative: [], visualMotif: "cover" }
];

export function OurStoryExperience() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [sound, setSound] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const scene = root.current!;
    const display = canvas.current!;
    const articles = Array.from(scene.querySelectorAll("article"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let book: ReturnType<typeof import("./book").createBook> | undefined;
    let cancelled = false;
    let frame = 0;
    let previous = -1;
    let position = 0;

    // The gap between consecutive text blocks is the page-turn interval.
    function update() {
      frame = 0;
      const bounds = articles.map(el => el.firstElementChild!.getBoundingClientRect());
      const focus = display.getBoundingClientRect();
      const rail = scene.querySelector("nav")!.getBoundingClientRect().top;
      const stacked = focus.bottom < rail - 10;
      const y = ((stacked ? focus.bottom : 72) + rail) / 2;
      position = 0;
      for (let i = 1; i < bounds.length; i++) {
        const from = bounds[i-1].bottom - 76;
        const to = bounds[i].top + 76;
        if (y < from) break;
        position = i-1 + Math.min(1,(y-from)/(to-from));
      }
      const current = Math.round(position);
      if (previous !== current) {
        if (previous !== -1 && audio.current?.state === "running") playTurn(audio.current, current === 6);
        previous = current;
        setActive(current);
      }
      scene.style.setProperty("--progress", String(position/9));
      const gap = Math.min(...bounds.map(b => Math.max(0, y-b.bottom, b.top-y)));
      book?.set(reduce.matches ? current : position, reduce.matches, gap / Math.max(1,focus.height));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    articles.forEach(a => observer.observe(a));
    observer.observe(display);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    reduce.addEventListener("change",schedule);
    update();
    import("./book").then(({createBook}) => {
      if (cancelled) return;
      book = createBook(display);
      update();
    }).catch(() => display.removeAttribute("data-ready"));
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      reduce.removeEventListener("change",schedule);
      book?.dispose();
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  function jump(i: number) {
    const target = document.getElementById(chapters[i].id);
    target?.focus({ preventScroll:true });
    target?.scrollIntoView({block:"start"});
  }
  function toggleSound() {
    if (sound) {
      void audio.current?.suspend();
    } else {
      audio.current ??= new AudioContext();
      void audio.current.resume();
      playTurn(audio.current, false);
    }
    setSound(!sound);
  }

  return (
    <div className={styles.story} ref={root}>
      <div className={styles.theatre}>
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.orbit}><i/><i/><i/></div>
          <div className={styles.poster} style={{backgroundImage:"url(/print/"+chapters[active].visualMotif+".webp)"}} />
          <canvas ref={canvas} />
        </div>
        <nav aria-label="Story chapters" className={styles.rail}>
          <label>
            {active === 0 ? "Chapters" : chapters[active].number + " / 09"} <ChevronDown size={15}/>
            <select value={active} aria-label="Jump to chapter" onChange={e => jump(Number(e.target.value))}>
              {chapters.map((c,i) => <option key={c.id} value={i}>{c.number} · {c.title}</option>)}
            </select>
          </label>
          <div className={styles.track}>
            {chapters.map((c,i) => <button key={c.id} aria-label={c.title} title={c.title} aria-current={active===i?"step":undefined} onClick={()=>jump(i)} />)}
          </div>
          <button onClick={toggleSound} aria-pressed={sound} aria-label="Page sounds">
            {sound ? <Volume2 size={17}/> : <VolumeX size={17}/>} <span>Sound {sound?"on":"off"}</span>
          </button>
        </nav>
      </div>
      {chapters.map((chapter,i) => (
        <article tabIndex={-1} id={chapter.id} key={chapter.id}>
          <div className={styles.copy}>
            {i===0 ? <>
              <p className={styles.label}>Our story <span>✦</span> Nine chapters</p>
              <h1>From the First <em>Impression</em> to LISHARO.</h1>
              <p>Open the book and follow the history of print, from the first marks in clay to our studio in Bengaluru.</p>
              <button className={styles.action} onClick={()=>jump(1)}>Begin the story <ArrowDown size={17}/></button>
            </> : i===9 ? <>
              <p className={styles.label}>09 <span>✦</span> The next chapter</p>
              <h2>For centuries, people have printed their stories. <em>Let us print yours.</em></h2>
              <Link href="/get-quote" className={styles.action}>Start your project <ArrowUpRight size={17}/></Link>
              <button onClick={()=>jump(0)} className={styles.restart}>Back to cover <ArrowUp size={14}/></button>
            </> : <>
              <p className={styles.label}>{chapter.number} <span>✦</span> {chapter.era}</p>
              <h2>{chapter.title}</h2>
              {chapter.narrative.map((p,j)=><p key={j}>{p}</p>)}
              {"historicalNote" in chapter && chapter.historicalNote && (
                <details><summary>Historical note</summary><p>{chapter.historicalNote}</p><cite>{chapter.sourceReference}</cite></details>
              )}
              <button className={styles.next} onClick={()=>jump(i+1)}>{chapters[i+1].title} <ArrowDown size={14}/></button>
            </>}
          </div>
        </article>
      ))}
    </div>
  );
}
