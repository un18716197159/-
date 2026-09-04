import { useEffect, useRef } from "react";

// small deterministic PRNG so a given seed always draws the same composition
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTE = ["#0b0809", "#171113", "#38040e", "#640d14"];

function drawComposition(ctx, w, h, seed) {
  const rand = mulberry32(seed);
  ctx.fillStyle = "#050405";
  ctx.fillRect(0, 0, w, h);

  const bands = 3 + Math.floor(rand() * 4);
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = PALETTE[Math.floor(rand() * PALETTE.length)];
    ctx.globalAlpha = 0.5 + rand() * 0.4;
    const x = rand() * w;
    const y = rand() * h;
    const bw = w * (0.2 + rand() * 0.6);
    const bh = h * (0.08 + rand() * 0.3);
    ctx.fillRect(x - bw / 2, y - bh / 2, bw, bh);
  }
  ctx.globalAlpha = 1;

  // fine line structure
  const lines = 10 + Math.floor(rand() * 18);
  ctx.strokeStyle = "rgba(201,195,188,0.06)";
  ctx.lineWidth = 1;
  for (let i = 0; i < lines; i++) {
    ctx.beginPath();
    ctx.moveTo(rand() * w, rand() * h);
    ctx.lineTo(rand() * w, rand() * h);
    ctx.stroke();
  }

  // one restrained oxblood mark, never used as a decorative accent elsewhere
  if (rand() > 0.4) {
    ctx.strokeStyle = "rgba(128,14,19,0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    const sx = rand() * w;
    const sy = rand() * h;
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (rand() - 0.5) * w * 0.4, sy + (rand() - 0.5) * h * 0.4);
    ctx.stroke();
  }

  // grain
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 14;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(imgData, 0, 0);
}

// the figure is never rendered as a clean recognizable shape — only as a
// heavily cropped, low-contrast fragment, and only when work.figure is true.
function drawFigureFragment(ctx, w, h, seed) {
  const rand = mulberry32(seed + 9001);
  ctx.save();
  ctx.globalAlpha = 0.14 + rand() * 0.08;
  ctx.strokeStyle = "#800e13";
  ctx.lineWidth = 1;

  const cx = w * (0.55 + rand() * 0.4);
  const cy = h * (0.5 + rand() * 0.4);
  const scale = Math.min(w, h) * (0.35 + rand() * 0.2);

  ctx.beginPath();
  ctx.moveTo(cx, cy - scale * 0.4);
  ctx.quadraticCurveTo(cx + scale * 0.18, cy, cx, cy + scale * 0.45);
  ctx.moveTo(cx - scale * 0.12, cy - scale * 0.15);
  ctx.lineTo(cx - scale * 0.22, cy + scale * 0.1);
  ctx.moveTo(cx + scale * 0.1, cy - scale * 0.1);
  ctx.lineTo(cx + scale * 0.2, cy + scale * 0.18);
  ctx.stroke();

  // clip the fragment further so it never reads as a whole figure
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.beginPath();
  ctx.rect(cx - scale * 0.3, cy - scale * 0.2, scale * 0.5, scale * 0.6);
  ctx.fill();
  ctx.restore();
}

export default function ArtworkCanvas({ seed, figure = false, className, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const w = 640;
    const h = 800;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    drawComposition(ctx, w, h, seed);
    if (figure) drawFigureFragment(ctx, w, h, seed);
  }, [seed, figure]);

  return <canvas ref={ref} className={className} style={style} aria-hidden="true" />;
}
