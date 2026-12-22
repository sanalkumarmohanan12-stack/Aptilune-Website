"use client";

import { useEffect, useRef } from "react";

type P = [number, number, number];

/** How the points arrange themselves, in turn: the AI (an orb), a document, then a course. */
function sphere(n: number): P[] {
  const out: P[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    out.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r]);
  }
  return out;
}

/** A page: an outline, a heading, and lines of text of different lengths. */
function page(n: number, rand: () => number): P[] {
  const out: P[] = [];
  const W = 0.78, H = 1.02;
  const edge = Math.floor(n * 0.22);
  for (let i = 0; i < edge; i++) {
    const t = (i / edge) * 2 * (W + H);
    let x: number, y: number;
    if (t < W) [x, y] = [-W / 2 + t, H / 2];
    else if (t < W + H) [x, y] = [W / 2, H / 2 - (t - W)];
    else if (t < 2 * W + H) [x, y] = [W / 2 - (t - W - H), -H / 2];
    else [x, y] = [-W / 2, -H / 2 + (t - 2 * W - H)];
    out.push([x, y, 0]);
  }
  const lines = 13;
  const lengths = Array.from({ length: lines }, (_, i) => (i === 0 ? 0.45 : 0.4 + rand() * 0.55));
  for (let i = out.length; i < n; i++) {
    const l = i % lines;
    const y = H / 2 - 0.12 - l * ((H - 0.2) / lines) - (l > 0 ? 0.04 : 0);
    const x = -W / 2 + 0.08 + rand() * (W - 0.16) * lengths[l];
    out.push([x, y + (rand() - 0.5) * (l === 0 ? 0.03 : 0.012), (rand() - 0.5) * 0.02]);
  }
  return out;
}

/** A course: five lesson cards, fanned out in a stack. */
function cards(n: number, rand: () => number): P[] {
  const out: P[] = [];
  const C = 5, W = 1.05, H = 0.26;
  for (let i = 0; i < n; i++) {
    const c = i % C;
    const oy = 0.62 - c * 0.31;
    const oz = (c - 2) * 0.12;
    const ox = (c - 2) * 0.05;
    const onEdge = rand() < 0.45;
    let x: number, y: number;
    if (onEdge) {
      const t = rand() * 2 * (W + H);
      if (t < W) [x, y] = [-W / 2 + t, H / 2];
      else if (t < W + H) [x, y] = [W / 2, H / 2 - (t - W)];
      else if (t < 2 * W + H) [x, y] = [W / 2 - (t - W - H), -H / 2];
      else [x, y] = [-W / 2, -H / 2 + (t - 2 * W - H)];
    } else {
      // a dot for the lesson number, and a line for its title
      if (rand() < 0.25) {
        const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.06;
        [x, y] = [-W / 2 + 0.12 + Math.cos(a) * r, Math.sin(a) * r];
      } else [x, y] = [-W / 2 + 0.26 + rand() * 0.55, (rand() - 0.5) * 0.025];
    }
    out.push([x + ox, y + oy, oz]);
  }
  return out;
}

/**
 * The hero's AI core: a field of glowing points drawn on a canvas in 3D. It rests as an orb,
 * then reads a document (the points form a page), builds a course (a fanned stack of lesson cards)
 * and returns to an orb, over and over. It turns slowly and leans towards the pointer, pauses when
 * off screen, and holds still as an orb for people who ask for less motion.
 */
export function AiCore({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 700px)").matches;
    const N = small ? 900 : 1800;
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const shapes = [sphere(N), page(N, rand), cards(N, rand)];
    // each point gets a shuffled slot in every shape, so the morph scatters nicely
    const order = shapes.map(() => {
      const o = Array.from({ length: N }, (_, i) => i);
      for (let i = N - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [o[i], o[j]] = [o[j], o[i]];
      }
      return o;
    });
    const pos = shapes[0].map((p) => [...p] as P);
    const twinkle = Array.from({ length: N }, () => rand());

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

    // the pointer, eased
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const HOLD = [3200, 3000, 3400]; // how long each shape stays, ms
    let shape = 0, since = 0, last = performance.now(), spin = 0, frame = 0;
    let flat = 0; // 0 for the orb, 1 for the page and cards (they turn to face us)

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(50, now - last);
      last = now;
      if (!still) {
        since += dt;
        if (since > HOLD[shape]) {
          since = 0;
          shape = (shape + 1) % shapes.length;
        }
        spin += dt * 0.00018;
      }
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      flat += ((shape === 0 ? 0 : 1) - flat) * 0.04;

      const target = shapes[shape], ord = order[shape];
      const k = still ? 1 : 0.055;
      for (let i = 0; i < N; i++) {
        const t = target[ord[i]], p = pos[i];
        p[0] += (t[0] - p[0]) * k;
        p[1] += (t[1] - p[1]) * k;
        p[2] += (t[2] - p[2]) * k;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const cx = small ? w * 0.5 : w * 0.66;
      const cy = small ? h * 0.3 : h * 0.46;
      const R = Math.min(w, h) * (small ? 0.3 : 0.34);
      // the orb spins; the page and the cards mostly face us, leaning a little with the pointer
      const ay = spin * (1 - flat) + (mx * 0.5 + Math.sin(now * 0.0004) * 0.25) * (0.4 + 0.6 * flat) - flat * 0.35;
      const ax = -my * 0.35 + 0.18 * flat;
      const sy = Math.sin(ay), cyy = Math.cos(ay), sx = Math.sin(ax), cxx = Math.cos(ax);
      const D = 3.2;

      for (let i = 0; i < N; i++) {
        const [x0, y0, z0] = pos[i];
        // turn around y, then x
        const x1 = x0 * cyy + z0 * sy;
        const z1 = -x0 * sy + z0 * cyy;
        const y1 = y0 * cxx - z1 * sx;
        const z2 = y0 * sx + z1 * cxx;
        const s = D / (D + z2);
        const X = cx + x1 * R * s;
        const Y = cy - y1 * R * s;
        const depth = (1 - z2) / 2; // 0 far .. 1 near
        const tw = 0.75 + 0.25 * Math.sin(now * 0.002 + twinkle[i] * 40);
        const a = (0.18 + 0.7 * depth) * tw;
        const size = (0.7 + 1.5 * depth) * s;
        // near points are warm coral, far ones fade to a cool slate; a few glint cream
        const glint = twinkle[i] > 0.97;
        ctx.fillStyle = glint
          ? `rgba(255,240,225,${a})`
          : `rgba(${Math.round(150 + 105 * depth)},${Math.round(120 + 37 * depth)},${Math.round(160 - 38 * depth)},${a})`;
        ctx.fillRect(X - size / 2, Y - size / 2, size, size);
      }
      // a soft core of light while it is an orb
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2);
      glow.addColorStop(0, `rgba(255,140,100,${0.16 * (1 - flat)})`);
      glow.addColorStop(1, "rgba(255,140,100,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
