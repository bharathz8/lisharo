import * as THREE from "three";

/**
 * Generates a subtle procedural paper grain bump/roughness texture on an HTMLCanvasElement.
 * Runs only in the browser and avoids any external image requests.
 */
export function createPaperGrainTexture(
  size = 256,
  intensity = 18
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = 128 + (Math.random() - 0.5) * intensity * 2;
      // Subtle horizontal cotton fibre streak
      const v = Math.max(0, Math.min(255, grain));
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

export interface CardArtworkOptions {
  bg: string;
  fg: string;
  accent: string;
  title: string;
  subtitle: string;
  detailLine: string;
  hasFoilBorder?: boolean;
  variant: "card" | "stationery" | "swatch" | "invitation";
}

/**
 * Generates crisp, high-DPI LISHARO branded artwork textures for 3D printed pieces.
 */
export function createPrintedArtworkTexture(
  opts: CardArtworkOptions
): THREE.CanvasTexture {
  const width = 1024;
  const height = opts.variant === "stationery" ? 1360 : 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Base paper fill
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle paper fibre flecks
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle =
        i % 2 === 0 ? "rgba(25,25,25,0.018)" : "rgba(255,255,255,0.025)";
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.fillRect(x, y, 2, 1);
    }

    // Optional fine foil border
    if (opts.hasFoilBorder) {
      ctx.strokeStyle = opts.accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(42, 42, width - 84, height - 84);
      ctx.lineWidth = 1;
      ctx.strokeRect(52, 52, width - 104, height - 104);
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (opts.variant === "card") {
      // Top micro eyebrow
      ctx.fillStyle = opts.accent;
      ctx.font = "500 20px 'IBM Plex Mono', monospace";
      ctx.fillText(opts.subtitle.toUpperCase(), width / 2, height * 0.34);

      // Main wordmark
      ctx.fillStyle = opts.fg;
      ctx.font = "500 76px Georgia, serif";
      ctx.fillText(opts.title, width / 2, height * 0.5);

      // Fine hairline
      ctx.fillStyle = opts.accent;
      ctx.fillRect(width / 2 - 70, height * 0.62, 140, 2);

      // Location detail
      ctx.fillStyle = opts.fg;
      ctx.globalAlpha = 0.78;
      ctx.font = "400 20px sans-serif";
      ctx.fillText(opts.detailLine, width / 2, height * 0.72);
      ctx.globalAlpha = 1;
    } else if (opts.variant === "stationery") {
      ctx.textAlign = "left";
      ctx.fillStyle = opts.fg;
      ctx.font = "500 54px Georgia, serif";
      ctx.fillText(opts.title, 100, 150);

      ctx.fillStyle = opts.accent;
      ctx.fillRect(100, 195, 180, 2);

      ctx.fillStyle = opts.fg;
      ctx.globalAlpha = 0.65;
      ctx.font = "400 22px monospace";
      ctx.fillText(opts.subtitle, 100, 240);

      // Subtle ruled editorial lines
      ctx.globalAlpha = 0.14;
      for (let y = 420; y < height - 180; y += 54) {
        ctx.fillRect(100, y, width - 200, 2);
      }
      ctx.globalAlpha = 0.65;
      ctx.font = "400 20px monospace";
      ctx.fillText(opts.detailLine, 100, height - 100);
      ctx.globalAlpha = 1;
    } else if (opts.variant === "swatch") {
      ctx.textAlign = "left";
      ctx.fillStyle = opts.fg;
      ctx.font = "500 32px monospace";
      ctx.fillText(opts.title, 70, height - 130);
      ctx.globalAlpha = 0.75;
      ctx.font = "400 22px sans-serif";
      ctx.fillText(opts.subtitle, 70, height - 80);
      ctx.globalAlpha = 1;
    } else {
      // Invitation / Editorial folded card
      ctx.fillStyle = opts.accent;
      ctx.font = "400 22px Georgia, serif";
      ctx.fillText(opts.subtitle, width / 2, height * 0.28);

      ctx.fillStyle = opts.fg;
      ctx.font = "italic 58px Georgia, serif";
      ctx.fillText(opts.title, width / 2, height * 0.48);

      ctx.fillStyle = opts.accent;
      ctx.fillRect(width / 2 - 48, height * 0.61, 96, 2);

      ctx.fillStyle = opts.fg;
      ctx.globalAlpha = 0.75;
      ctx.font = "400 20px monospace";
      ctx.fillText(opts.detailLine, width / 2, height * 0.73);
      ctx.globalAlpha = 1;
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
