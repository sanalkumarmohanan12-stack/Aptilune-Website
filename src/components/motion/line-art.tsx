"use client";

import { useEffect, useRef } from "react";
import { samples, shape as getShape, type P, type ShapeName } from "./glyphs";

type Props = {
  /** The drawings to show, in turn; one stays put. */
  shapes: ShapeName[];
  /** How long each drawing stays, ms, when there are several. */
  hold?: number;
  /** The hero's layout: the art sits right of centre, rising clear of the product window. */
  hero?: boolean;
  /** Half the drawing's size as a share of the canvas's shorter side. */
  size?: number;
  /** light: white lines with yellow highlights, for colour blocks; dark: navy ink with blue. */
  ink?: "light" | "dark";
  /** The highlight colour, as "r,g,b", when the default would not show (blue on a blue card). */
  accent?: string;
  className?: string;
};

const INKS = {
  light: { line: "255,255,255", accent: "255,197,49", halo: 0.16 },
  dark: { line: "11,18,48", accent: "47,91,255", halo: 0.07 },
};

/**
 * Glowing 3D line art on a canvas. When it scrolls into view a swarm of sparks gathers into the
 * drawing, which then draws itself in as crisp lines and leans gently towards the pointer. With
 * several shapes it moves on to the next every few seconds: the lines let go, the sparks fly to the
 * new shape, and it draws in again. A globe turns slowly. Paused off screen; still for people who
 * ask for less motion.
 */
export function LineArt({ shapes, hold = 3400, hero = false, size = 0.42, ink = "light", accent, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = shapes.join(",");

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const names = key.split(",") as ShapeName[];
    const LINE = INKS[ink].line, ACCENT = accent ?? INKS[ink].accent, HALO = INKS[ink].halo;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 700px)").matches;
    let seed = 11;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const list = names.map(getShape);
    const N = hero ? (small ? 360 : 640) : 220;
    const targets = list.map((s) => samples(s, N, rand));
    // the sparks start scattered in a loose cloud and gather on the first shape
    const pos: P[] = Array.from({ length: N }, () => {
      const a = rand() * Math.PI * 2, b = Math.acos(2 * rand() - 1), r = 1.4 + rand() * 0.9;
      return [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r];
    });
    const speed = Array.from({ length: N }, () => 0.05 + rand() * 0.05);

    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false, started = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) started = true;
    }, { threshold: 0.15 });
    io.observe(canvas);

    let idx = 0, prev = -1, since = still ? 99999 : 0, last = performance.now(), spin = 0.6, frame = 0;
    let round = list[0].round ? 1 : 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(50, now - last);
      last = now;
      if (!visible || !started) return;
      if (!still) {
        since += dt;
        spin += dt * 0.00022;
        if (list.length > 1 && since > hold) {
          prev = idx;
          idx = (idx + 1) % list.length;
          since = 0;
        }
      }
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      round += ((list[idx].round ? 1 : 0) - round) * 0.05;

      // the sparks fly to their places on the current shape
      const tgt = targets[idx];
      for (let i = 0; i < N; i++) {
        const k = still ? 1 : speed[i], p = pos[i], t = tgt[i];
        p[0] += (t[0] - p[0]) * k;
        p[1] += (t[1] - p[1]) * k;
        p[2] += (t[2] - p[2]) * k;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const flat = 1 - round;
      // in the hero on narrow screens the art sits centred above the product window
      const narrow = w < 1000;
      const cx = hero ? (narrow ? w * 0.5 : w * (0.675 - 0.05 * flat)) : w / 2;
      const cy = hero ? (narrow ? h * 0.27 : h * (0.45 - 0.07 * flat)) : h / 2;
      const R = hero ? (narrow ? Math.min(w * 0.3, h * 0.24) : Math.min(w, h) * (0.32 - 0.02 * flat)) : Math.min(w, h) * size;
      const ay = spin * round + (mx * 0.4 + Math.sin(now * 0.0005) * 0.16) * (0.3 + 0.7 * flat) - 0.1 * flat;
      const ax = -my * 0.25 + 0.14 * flat + 0.12 * round;
      const sy = Math.sin(ay), cyy = Math.cos(ay), sx = Math.sin(ax), cxx = Math.cos(ax);
      const D = 3.4;
      const project = (x0: number, y0: number, z0: number) => {
        const x1 = x0 * cyy + z0 * sy;
        const z1 = -x0 * sy + z0 * cyy;
        const y1 = y0 * cxx - z1 * sx;
        const z2 = y0 * sx + z1 * cxx;
        const s = D / (D + z2);
        return [cx + x1 * R * s, cy - y1 * R * s, (1 - z2) / 2] as const;
      };

      // a soft light behind
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.35);
      glow.addColorStop(0, `rgba(${LINE},${hero ? 0.14 : 0.08})`);
      glow.addColorStop(1, `rgba(${LINE},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(cx - R * 1.5, cy - R * 1.5, R * 3, R * 3);

      // orbit rings around the globe
      if (hero && round > 0.05) {
        ctx.lineWidth = 1;
        for (const [tilt, rr, al] of [[0.3, 1.34, 0.3], [-0.5, 1.18, 0.18]] as const) {
          ctx.strokeStyle = `rgba(${ACCENT},${al * round * 1.6})`;
          ctx.beginPath();
          ctx.ellipse(cx, cy, R * rr, R * rr * 0.24, tilt, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      const thick = Math.max(1, R / 150);
      const drawShape = (si: number, grow: number, fade: number) => {
        const s = list[si];
        s.lines.forEach((ln, li) => {
          // lines draw in one after another
          const start = (li / s.lines.length) * 0.55;
          const f = Math.max(0, Math.min(1, (grow - start) / 0.45));
          if (f <= 0) return;
          const n = ln.p.length, upto = f * (n - 1);
          const col = ln.accent ? ACCENT : LINE;
          const lw = (ln.w ?? 1) * thick;
          const base = (ln.dim ? 0.5 : 0.95) * fade;
          let [px, py, pd] = project(...ln.p[0]);
          for (let i = 1; i <= Math.ceil(upto); i++) {
            const t = Math.min(1, upto - (i - 1));
            const a = ln.p[i - 1], b = ln.p[i];
            const [qx, qy, qd] = project(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
            // the far side of the globe is fainter
            const depth = s.round ? 0.18 + 0.82 * ((pd + qd) / 2) ** 1.4 : 1;
            ctx.strokeStyle = `rgba(${col},${HALO * base * depth})`;
            ctx.lineWidth = lw * 6;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
            ctx.strokeStyle = `rgba(${col},${base * depth})`;
            ctx.lineWidth = lw;
            ctx.stroke();
            [px, py, pd] = [qx, qy, qd];
          }
        });
      };

      // the old drawing lets go quickly; the new one draws in once the sparks arrive
      if (prev >= 0 && since < 400) drawShape(prev, 1, 1 - since / 400);
      const grow = still ? 1 : Math.max(0, Math.min(1, (since - 450) / 1300));
      drawShape(idx, grow, 1);

      // sparks: bright while travelling, a faint shimmer once settled
      const sparkle = still ? 0.15 : Math.max(0.15, 1 - Math.max(0, since - 900) / 700);
      for (let i = 0; i < N; i++) {
        const [X, Y, d] = project(...pos[i]);
        const tw = 0.6 + 0.4 * Math.sin(now * 0.003 + i * 1.7);
        ctx.fillStyle = `rgba(${i % 3 === 0 ? ACCENT : LINE},${sparkle * tw * (0.35 + 0.65 * d)})`;
        const r = (hero ? 1.7 : 1.3) * (0.6 + d);
        ctx.fillRect(X - r / 2, Y - r / 2, r, r);
      }
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [key, hold, hero, size, ink, accent]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
