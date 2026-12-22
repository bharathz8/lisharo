"use client";

interface HeroStaticFallbackProps {
  activeCollectionIndex: number;
}

/**
 * High-craft static & reduced-motion fallback preserving the exact LISHARO
 * layered paper composition in warm ivory, heritage burgundy, charcoal, and gold foil.
 */
export function HeroStaticFallback({ activeCollectionIndex }: HeroStaticFallbackProps) {
  const rotationOffset = (activeCollectionIndex - 1) * 2.5;

  return (
    <div
      className="relative w-full h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] flex items-center justify-center select-none"
      aria-label="LISHARO tactile print collection preview"
    >
      {/* Ambient studio shadow */}
      <div className="absolute w-[78%] h-[62%] rounded-full bg-charcoal/[0.06] blur-3xl translate-y-10" />

      {/* Back Layer: Ivory Textured Stationery */}
      <div
        className="absolute w-[230px] sm:w-[270px] h-[300px] sm:h-[350px] bg-porcelain border border-border-subtle shadow-[0_24px_60px_rgba(25,25,25,0.08)] p-6 flex flex-col justify-between transition-transform duration-700"
        style={{
          transform: `translate(-18%, -8%) rotate(${-7 + rotationOffset}deg)`,
        }}
      >
        <div>
          <p className="font-serif text-lg tracking-[0.25em] text-charcoal">LISHARO</p>
          <div className="w-12 h-px bg-gold mt-2" />
          <p className="font-mono text-[9px] tracking-[0.2em] text-muted mt-2 uppercase">
            600 GSM Cotton
          </p>
        </div>
        <div className="space-y-2.5 opacity-20">
          <div className="h-px bg-charcoal w-full" />
          <div className="h-px bg-charcoal w-5/6" />
          <div className="h-px bg-charcoal w-4/6" />
        </div>
        <p className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
          Bengaluru · Studio Press
        </p>
      </div>

      {/* Mid Layer: Champagne Paper Swatch */}
      <div
        className="absolute w-[210px] sm:w-[250px] h-[140px] sm:h-[165px] bg-[#D8C5A0] border border-gold/50 shadow-[0_20px_50px_rgba(25,25,25,0.1)] p-5 flex flex-col justify-end transition-transform duration-700"
        style={{
          transform: `translate(24%, -22%) rotate(${8 - rotationOffset}deg)`,
        }}
      >
        <p className="font-mono text-[10px] tracking-[0.2em] text-charcoal uppercase">
          Champagne Foil & Stock
        </p>
        <p className="font-sans text-[11px] text-charcoal/75">
          Archival Laid · 350 GSM
        </p>
      </div>

      {/* Mid Layer: Charcoal Gold Card */}
      <div
        className="absolute w-[240px] sm:w-[290px] h-[150px] sm:h-[180px] bg-charcoal border border-gold/40 shadow-[0_28px_70px_rgba(25,25,25,0.22)] p-6 flex flex-col items-center justify-center text-center transition-transform duration-700"
        style={{
          transform: `translate(16%, 22%) rotate(${5 + rotationOffset}deg)`,
        }}
      >
        <div className="w-full h-full border border-gold/35 flex flex-col items-center justify-center px-4">
          <span className="font-mono text-[9px] tracking-[0.28em] text-gold uppercase">
            Precision Print
          </span>
          <span className="font-serif text-xl sm:text-2xl tracking-[0.28em] text-porcelain mt-1.5">
            LISHARO
          </span>
        </div>
      </div>

      {/* Foreground Hero Card: Heritage Burgundy with Champagne Gold Foil */}
      <div
        className="relative z-10 w-[265px] sm:w-[330px] h-[165px] sm:h-[205px] bg-burgundy shadow-[0_32px_80px_rgba(105,45,54,0.28)] p-3.5 transition-transform duration-700"
        style={{
          transform: `translate(-6%, 4%) rotate(${-3 + rotationOffset * 0.5}deg)`,
        }}
      >
        <div className="w-full h-full border border-gold/70 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
          <div className="absolute inset-2 border border-gold/30 pointer-events-none" />
          <span className="font-mono text-[9px] tracking-[0.28em] text-gold uppercase">
            Bespoke Edition
          </span>
          <span className="font-serif text-2xl sm:text-3xl tracking-[0.3em] text-porcelain mt-2">
            LISHARO
          </span>
          <span className="w-14 h-px bg-gold/80 my-2.5" />
          <span className="font-mono text-[9px] tracking-[0.22em] text-porcelain/80 uppercase">
            Bengaluru · India
          </span>
        </div>
      </div>
    </div>
  );
}

