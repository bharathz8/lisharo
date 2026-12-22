"use client";

import { useState, useRef } from "react";
import { HOME_CONTENT } from "@/content/home";

export function FinishingExplorerSection() {
  const finishes = HOME_CONTENT.finishingExplorer.finishes;
  const [selectedId, setSelectedId] = useState<string>(finishes[0].id);
  const [lightPos, setLightPos] = useState({ x: 38, y: 34 });
  const stageRef = useRef<HTMLDivElement>(null);

  const activeFinish = finishes.find((f) => f.id === selectedId) ?? finishes[0];

  const texture = activeFinish.id === "gold-foil" ? "foil" : activeFinish.id === "embossing" ? "cotton" : null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLightPos({ x, y });
  };

  // Visual material presets per finish
  const getMaterialStyle = () => {
    switch (activeFinish.id) {
      case "gold-foil":
        return {
          cardBg: "#191919",
          textColor: "#B89B68",
          borderColor: "rgba(184, 155, 104, 0.75)",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(246, 224, 173, 0.45), transparent 48%)`,
          textShadow: "0 1px 2px rgba(0,0,0,0.6)",
        };
      case "embossing":
        return {
          cardBg: "#FFFEFB",
          textColor: "#EAE4D6",
          borderColor: "#DFD8CA",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.9), rgba(215, 206, 190, 0.25) 55%)`,
          textShadow: `${(50 - lightPos.x) * 0.06}px ${(50 - lightPos.y) * 0.06}px 3px rgba(25,25,25,0.28), -1px -1px 2px rgba(255,255,255,0.95)`,
        };
      case "debossing":
        return {
          cardBg: "#F8F6F0",
          textColor: "#DFD8CA",
          borderColor: "#CFC6B4",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.65), rgba(25, 25, 25, 0.04) 60%)`,
          textShadow: `${(lightPos.x - 50) * 0.05}px ${(lightPos.y - 50) * 0.05}px 2px rgba(25,25,25,0.35), 1px 1px 1px rgba(255,255,255,0.9)`,
        };
      case "matte-finish":
        return {
          cardBg: "#692D36",
          textColor: "#FFFEFB",
          borderColor: "rgba(255, 254, 251, 0.2)",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.09), transparent 55%)`,
          textShadow: "none",
        };
      case "gloss-finish":
        return {
          cardBg: "#692D36",
          textColor: "#FFFEFB",
          borderColor: "rgba(255, 254, 251, 0.45)",
          sheen: `linear-gradient(${115 + (lightPos.x - 50) * 0.5}deg, transparent 25%, rgba(255,255,255,0.38) 48%, transparent 65%)`,
          textShadow: "0 1px 4px rgba(0,0,0,0.25)",
        };
      case "spot-uv":
        return {
          cardBg: "#191919",
          textColor: "#33312E",
          borderColor: "rgba(255, 255, 255, 0.12)",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.28), transparent 40%)`,
          textShadow: `0 0 12px rgba(255,255,255,${Math.max(0.08, 0.45 - Math.abs(lightPos.x - 50) * 0.008)})`,
        };
      default: // textured-paper
        return {
          cardBg: "#EDE7DA",
          textColor: "#191919",
          borderColor: "#B8AF9E",
          sheen: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255, 252, 245, 0.65), transparent 55%)`,
          textShadow: "none",
        };
    }
  };

  const mat = getMaterialStyle();

  return (
    <section
      aria-labelledby="finishing-explorer-heading"
      className="bg-porcelain py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14">
          <p className="text-eyebrow text-muted mb-3">
            {HOME_CONTENT.finishingExplorer.eyebrow}
          </p>
          <h2
            id="finishing-explorer-heading"
            className="text-section-fluid text-charcoal"
          >
            {HOME_CONTENT.finishingExplorer.headline}
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4 leading-relaxed">
            {HOME_CONTENT.finishingExplorer.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Finish Selector Tabs */}
          <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="Print Finishes">
            {finishes.map((finish) => {
              const isSelected = finish.id === activeFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(finish.id)}
                  className={`w-full text-left px-5 py-4 border transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? "bg-ivory border-burgundy text-charcoal"
                      : "bg-porcelain border-border-subtle text-charcoal/75 hover:border-charcoal/40"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted block">
                      {finish.code}
                    </span>
                    <span className="font-serif text-2xl">{finish.name}</span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isSelected ? "bg-burgundy" : "bg-border-subtle"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Material & Studio Light Stage */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              className="relative bg-ivory border border-border-subtle p-8 sm:p-14 lg:p-20 flex flex-col items-center justify-center min-h-[420px] sm:min-h-[480px] select-none overflow-hidden cursor-crosshair"
            >
              {/* Light Angle Indicator */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between font-mono text-[11px] text-muted">
                <span>STUDIO LIGHT · MOVE POINTER ACROSS SAMPLE</span>
                <span>
                  {Math.round(lightPos.x)}° / {Math.round(lightPos.y)}°
                </span>
              </div>

              {/* Central Tactile Sample Card */}
              <div
                data-lazy-print=""
                className="relative w-full max-w-[440px] aspect-[1.65/1] p-3 sm:p-8 flex flex-col items-center justify-center text-center transition-colors duration-500 shadow-[0_28px_70px_rgba(25,25,25,0.16)]"
                style={{
                  backgroundColor: mat.cardBg,
                  backgroundImage: texture ? "url(/print/" + texture + ".webp)" : "url(/grain.svg)",
                  backgroundSize: "cover",
                  border: `1px solid ${mat.borderColor}`,
                  transform: `perspective(900px) rotateY(${(lightPos.x - 50) * 0.14}deg) rotateX(${(50 - lightPos.y) * 0.1}deg)`,
                  transition: "transform 120ms ease-out, background-color 400ms ease",
                }}
              >
                {/* Dynamic Light Sheen */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: mat.sheen, mixBlendMode: texture ? "overlay" : "normal" }}
                />

                <div
                  className="relative z-10 w-full h-full border flex flex-col items-center justify-center px-4"
                  style={{ borderColor: mat.borderColor, visibility: texture ? "hidden" : "visible" }}
                >
                  <span
                    className="font-mono text-[10px] tracking-[0.28em] uppercase"
                    style={{ color: mat.textColor, textShadow: mat.textShadow }}
                  >
                    {activeFinish.name}
                  </span>
                  <span
                    className="font-serif text-2xl sm:text-4xl tracking-[0.26em] uppercase mt-2"
                    style={{ color: mat.textColor, textShadow: mat.textShadow }}
                  >
                    LISHARO
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-[0.2em] uppercase mt-3 opacity-80"
                    style={{ color: mat.textColor }}
                  >
                    Bengaluru · Studio Press
                  </span>
                </div>
              </div>

              {/* Active Finish Technical Details */}
              <div className="mt-10 text-center max-w-lg">
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  {activeFinish.summary}
                </p>
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase mt-2">
                  {activeFinish.specs}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
