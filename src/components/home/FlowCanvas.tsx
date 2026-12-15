"use client";

import { useEffect, useRef } from "react";

/**
 * "Chaos to order": scattered documents drift in from the left and are
 * straightened into neat violet lines on the right. Pure 2D canvas, no WebGL.
 */
const COUNT = 110;
const LANES = 9;
const GAP = 14;

type Item = {
  x: number; y0: number; w: number; h: number; rot: number; spin: number;
  vx: number; phase: number; amp: number; lane: number;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (t: number) => t * t * (3 - 2 * t);

export function FlowCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let fg = "#f2eef7";
    let violet = "#9b5cf0";
    let raf = 0;
    let last = 0;
    let visible = true;

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      fg = s.getPropertyValue("--fg").trim() || fg;
      violet = s.getPropertyValue("--violet").trim() || violet;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (it: Partial<Item>, anywhere: boolean): Item =>
      Object.assign(it, {
        x: anywhere ? rand(-60, W) : rand(-140, -20),
        y0: rand(H * 0.1, H * 0.78),
        w: rand(14, 40), h: rand(9, 24),
        rot: rand(-0.9, 0.9), spin: rand(-0.008, 0.008),
        vx: rand(0.55, 1.2), phase: rand(0, 6.28), amp: rand(8, 28),
        lane: Math.floor(rand(0, LANES)),
      }) as Item;

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    resize();
    readColors();
    const items = Array.from({ length: COUNT }, () => spawn({}, true));

    const frame = (time: number) => {
      // Time-based motion: same speed at 30, 60 or 120 fps.
      const dt = last ? Math.min(3, (time - last) / 16.67) : 1;
      last = time;
      const zs = W * 0.4;
      const ze = W * 0.62;
      const cy = H * 0.42;
      ctx.clearRect(0, 0, W, H);

      for (const it of items) {
        const e = smooth(Math.min(1, Math.max(0, (it.x - zs) / (ze - zs))));
        if (!reduce) {
          it.x += it.vx * (1 + e) * dt;
          it.rot += it.spin * dt * (1 - e);
        }
        const chaosY = it.y0 + (reduce ? 0 : Math.sin(time / 1000 + it.phase) * it.amp);
        const laneY = cy + (it.lane - (LANES - 1) / 2) * GAP;
        const y = chaosY + (laneY - chaosY) * e;
        const w = it.w + (26 - it.w) * e;
        const h = it.h + (4 - it.h) * e;
        const fade = Math.max(0, 1 - Math.max(0, (it.x - W * 0.8) / (W * 0.2)));

        ctx.save();
        ctx.translate(it.x, y);
        ctx.rotate(it.rot * (1 - e));
        if (e < 1) {
          ctx.globalAlpha = 0.28 * (1 - e) * fade;
          ctx.strokeStyle = fg;
          ctx.lineWidth = 1;
          roundRect(-w / 2, -h / 2, w, h, Math.min(3, h / 2));
          ctx.stroke();
          ctx.fillStyle = fg;
          ctx.fillRect(-w / 2 + 4, -h / 2 + 4, w * 0.5, 1.2);
          if (h > 14) ctx.fillRect(-w / 2 + 4, -h / 2 + 8, w * 0.35, 1.2);
        }
        if (e > 0) {
          ctx.globalAlpha = 0.9 * e * fade;
          ctx.fillStyle = violet;
          roundRect(-w / 2, -h / 2, w, h, Math.min(3, h / 2));
          ctx.fill();
        }
        ctx.restore();
        if (it.x > W + 40) spawn(it, false);
      }
      ctx.globalAlpha = 1;
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    // Stop drawing when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    // Repaint with the right colours when the theme changes.
    const themeWatch = new MutationObserver(() => {
      readColors();
      if (reduce) start();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onResize = () => {
      resize();
      if (reduce) start();
    };
    window.addEventListener("resize", onResize);
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
