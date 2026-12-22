"use client";

import { useEffect, useRef } from "react";
import styles from "./PaperJourney.module.css";

type Source = HTMLCanvasElement & {
  release?: () => { x: number; y: number };
  reset?: () => void;
};
const clamp = (v:number) => Math.min(1,Math.max(0,v));
const mix = (a:number,b:number,t:number) => a+(b-a)*t;
function ease(v:number) {
  const t=clamp(v);
  return t*t*(3-2*t);
}

// Cache the printing once. The moving surface only needs a small strip mesh.
function stationery() {
  const stock = document.createElement("canvas");
  stock.width=360;
  stock.height=480;
  const c=stock.getContext("2d")!;
  const tint=c.createLinearGradient(0,0,360,480);
  tint.addColorStop(0,"#fff9ea");
  tint.addColorStop(.55,"#f6e7c9");
  tint.addColorStop(1,"#cfab77");
  c.fillStyle=tint;
  c.fillRect(0,0,360,480);
  c.fillStyle="#6932150d";
  for(let i=0;i<17000;i++) c.fillRect(i*47.13%360,i*i*3.912%480,1.4,1.4);
  c.strokeStyle="#bb8a48";
  c.lineWidth=2;
  for(const n of [14,22]) c.strokeRect(n,n,360-2*n,480-2*n);
  for(const [x,y] of [[42,42],[318,438]]) {
    c.save();
    c.translate(x,y);
    if(x>100)c.rotate(Math.PI);
    for(let i=0;i<18;i++) {
      c.beginPath();
      c.moveTo(0,0);
      c.quadraticCurveTo(i*2,92-i*4,75+i*3,80-i*4);
      c.stroke();
    }
    c.restore();
  }
  c.textAlign="center";
  c.font="italic 177px Georgia, serif";
  c.fillStyle="#64172a";
  c.fillText("L",174,280);
  c.font="18px Georgia, serif";
  c.fillText("L I S H A R O",180,334);
  return stock;
}

function artist(canvas:HTMLCanvasElement) {
  const stock=stationery();
  const ctx=canvas.getContext("2d")!;
  const size=innerWidth<700?218:420;
  const ratio=Math.min(1.5,devicePixelRatio);
  canvas.style.width=canvas.style.height=size+"px";
  canvas.width=canvas.height=Math.ceil(size*ratio);
  return (x:number,y:number,width:number,angle:number,turn:number,curl:number) => {
    canvas.style.transform="translate3d("+(x-size/2)+"px,"+(y-size/2)+"px,0)";
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,size,size);
    if(width<1)return;
    ctx.translate(size/2,size/2);
    ctx.rotate(angle);
    const h=width*4/3;
    const pieces=24;
    const dx=width/pieces;
    const twirl=.16+.84*Math.abs(Math.cos(turn));
    const ridge=(u:number)=>Math.sin(u*4.5+turn)*curl*width*.125;
    const depth=width*curl*.14;
    ctx.fillStyle="#34130e35";
    ctx.beginPath();
    for(let i=0;i<=pieces;i++) {
      const u=i/pieces;
      ctx.lineTo((u-.5)*width*twirl+depth*.3,ridge(u)-h/2+depth+2);
    }
    for(let i=pieces;i>=0;i--) {
      const u=i/pieces;
      ctx.lineTo((u-.5)*width*twirl+depth*.3,ridge(u)+h/2+depth+2);
    }
    ctx.fill();
    for(let i=0;i<pieces;i++) {
      const u=i/pieces;
      const slope=(ridge((i+1)/pieces)-ridge(u))/dx;
      ctx.save();
      ctx.transform(twirl,slope,0,1,(u-.5)*width*twirl,ridge(u)-h/2);
      ctx.drawImage(stock,360*u,0,360/pieces,480,0,0,dx+.65,h);
      ctx.fillStyle=slope<0?"rgba(85,38,5,"+(-slope*.39)+")":"rgba(255,255,245,"+(slope*.7)+")";
      ctx.fillRect(0,0,dx+.65,h);
      ctx.restore();
    }
  };
}

export function PaperJourney() {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=ref.current!;
    const main=el.closest("main")!;
    const source=main.querySelector<Source>("[data-paper-source]")!;
    const book=main.querySelector<HTMLElement>("[data-home-book]")!;
    const mount=book.querySelector<HTMLElement>("[data-sheet-mount]")!;
    const artwork=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(!entry.isIntersecting)continue;
        entry.target.removeAttribute("data-lazy-print");
        artwork.unobserve(entry.target);
      }
    },{rootMargin:"450px 0px"});
    main.querySelectorAll("[data-lazy-print]").forEach(node=>artwork.observe(node));
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let draw:ReturnType<typeof artist> | undefined;
    let sections:{top:number;bottom:number}[]=[];
    let start={x:0,y:0,width:0};
    let landing={x:0,y:0,width:0};
    let origin:{x:number;y:number} | undefined;
    let viewport=0, screen=0, frame=0, dirty=true;
    let lastOpen=-1;

    function measure() {
      dirty=false;
      screen=document.documentElement.clientWidth;
      viewport=innerHeight;
      const offset=scrollY;
      const art=source.getBoundingClientRect();
      start={x:art.left,y:art.top+offset,width:art.width};
      // Measure against the open spread, independent of the current cover angle.
      book.style.setProperty("--open","1");
      const target=mount.getBoundingClientRect();
      landing={x:target.left+target.width/2,y:target.top+offset+target.height/2,width:Math.min(194,mount.offsetWidth)};
      lastOpen=-1;
      sections=Array.from(main.querySelectorAll(":scope > section")).slice(2).map(node=>{
        const rect=node.getBoundingClientRect();
        return {top:rect.top+offset,bottom:rect.bottom+offset};
      });
    }

    function update() {
      frame=0;
      if (document.hidden) return;
      if(motion.matches) {
        el.hidden=true;
        book.style.setProperty("--open","1");
        if(origin)source.reset?.();
        origin=undefined;
        lastOpen=-1;
        return;
      }
      if(dirty)measure();
      const y=scrollY;
      const compact=screen<760;
      const focus=viewport*.51;
      const dock=landing.y-focus;
      const open=ease((y-dock+viewport*.65)/(viewport*.47));
      if(open!==lastOpen) {
        book.style.setProperty("--open",String(open));
        lastOpen=open;
      }
      if(y<=1||!sections.length||y+focus>=sections[sections.length-1].bottom) {
        el.hidden=true;
        if(y<=1 && origin) {source.reset?.();origin=undefined}
        return;
      }
      draw??=artist(el);
      el.hidden=false;
      const hold=Math.min(110,viewport*.115);
      const leave=dock+hold;
      if(y<leave) {
        origin??=source.release?.()??{x:.46,y:.64};
        const t=clamp(y/Math.max(1,dock-hold));
        const glide=ease(t);
        const lift=Math.sin(Math.PI*t);
        const x=mix(start.x+origin.x*start.width,landing.x,glide)+screen*.103*Math.sin(2*Math.PI*t)*lift;
        const sy=mix(start.y+origin.y*start.width,landing.y,glide)-y;
        draw(x,sy,landing.width*ease(t*4)*(1-.26*lift),mix(-1.05,-.122,glide)+lift*1.84,
          glide*Math.PI*2,.035+.94*lift);
        return;
      }

      // Cross the viewport only in the whitespace between consecutive sections.
      // Follow the outer edge beside text, product cards and form controls.
      const cursor=y+focus;
      const gutter=compact ? 15 : Math.max(screen*.031,(screen-1480)/2);
      const small=compact ? 22 : Math.min(76,gutter*1.42);
      const large=compact?Math.min(75,screen*.2):Math.min(136,screen*.13);
      const edge=(n:number)=>n%2?gutter:screen-gutter;
      const first=sections[0].top;
      if(cursor<first) {
        const t=clamp((y-leave)/Math.max(1,first-focus-leave));
        const glide=ease(t);
        if (screen<1024) {
          // In the stacked layout skirt the story text, then return over the seam.
          const depart=ease(t/.27);
          const arrive=ease((t-.78)/.22);
          const x=mix(mix(landing.x,edge(0),depart),screen/2,arrive);
          const sy=mix(mix(landing.y-y,focus-65,depart),focus,glide);
          const width=mix(mix(landing.width,small,depart),large,arrive);
          draw(x,sy,width,mix(-.122,.58,glide),glide*Math.PI,.035+.78*glide);
          return;
        }
        draw(mix(landing.x,screen/2,ease((t-.48)/.52))-Math.sin(t*Math.PI)*screen*.052,
          mix(landing.y-y,focus,glide)+Math.sin(t*Math.PI)*viewport*.087,mix(landing.width,large,glide),
          mix(-.122,.58,glide)-Math.sin(Math.PI*t)*.65,glide*Math.PI,.035+.78*glide);
        return;
      }
      let index=sections.findIndex(s=>cursor<s.bottom);
      if(index<0)index=sections.length-1;
      const {top,bottom}=sections[index];
      const band=Math.min(compact?126:215,(bottom-top)*.29);
      const incoming=clamp((cursor-top)/band);
      const outgoing=clamp((bottom-cursor)/band);
      const progress=(cursor-top)/(bottom-top);
      const near=Math.min(incoming,outgoing);
      const bend=ease(near);
      const side=index%2?-1:1;
      const x=mix(screen/2,edge(index),Math.sin(near*Math.PI/2));
      const seam=(incoming<outgoing ? top : bottom)-y;
      const sy=mix(seam,viewport*(.51+.145*Math.sin(2*Math.PI*progress)),bend**3);
      const finish=index===sections.length-1 ? ease(outgoing) : 1;
      const roll=(1-bend)*.58 + bend*side*.32*Math.sin(4*Math.PI*progress);
      draw(x,sy,mix(large,small,bend)*finish,roll,
        Math.PI*(1+index+progress+.14*Math.sin(4*Math.PI*progress)),.81-.34*bend);
    }

    function schedule() {
      if(!frame&&!document.hidden)frame=requestAnimationFrame(update);
    }
    const resize=new ResizeObserver(()=>{dirty=true;schedule()});
    resize.observe(main);
    resize.observe(source);
    resize.observe(book);
    function refresh(){dirty=true;draw=undefined;schedule()}
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",refresh);
    motion.addEventListener("change",refresh);
    document.addEventListener("visibilitychange",schedule);
    schedule();
    return ()=>{
      cancelAnimationFrame(frame);
      resize.disconnect();
      artwork.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",refresh);
      motion.removeEventListener("change",refresh);
      document.removeEventListener("visibilitychange",schedule);
    };
  },[]);
  return <canvas hidden ref={ref} aria-hidden="true" className={styles.sheet}/>;
}
