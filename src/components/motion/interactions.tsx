"use client";

import { useEffect } from "react";

/** How far a card leans towards the pointer, in degrees, and how far a button follows it, in pixels. */
const TILT = 7;
const PULL = 6;

/**
 * The page's small responses to the pointer (globals.css, "Interactions"): a soft coral light that
 * follows it across the dark sections, cards marked data-tilt that lean towards it, and buttons that
 * lean a little after it. Nothing happens on touch screens or for people who ask for less motion.
 */
export function Interactions() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    let last: PointerEvent | null = null;
    let tilted: HTMLElement | null = null;
    let pulled: HTMLElement | null = null;

    const settle = (el: HTMLElement | null, ...props: string[]) => {
      if (el) for (const p of props) el.style.removeProperty(p);
    };

    const update = () => {
      frame = 0;
      if (!last) return;
      const { clientX: x, clientY: y } = last;
      root.style.setProperty("--cx", `${x}px`);
      root.style.setProperty("--cy", `${y}px`);

      const target = last.target instanceof Element ? last.target : null;
      const card = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (card !== tilted) settle(tilted, "--rx", "--ry");
      tilted = card;
      if (card) {
        const box = card.getBoundingClientRect();
        const dx = (x - box.left) / box.width - 0.5;
        const dy = (y - box.top) / box.height - 0.5;
        card.style.setProperty("--ry", `${(dx * TILT * 2).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-dy * TILT * 2).toFixed(2)}deg`);
      }

      const button = target?.closest<HTMLElement>(".btn, .btn-quiet") ?? null;
      if (button !== pulled) settle(pulled, "--px", "--py");
      pulled = button;
      if (button) {
        const box = button.getBoundingClientRect();
        button.style.setProperty("--px", `${(((x - box.left) / box.width - 0.5) * PULL * 2).toFixed(1)}px`);
        button.style.setProperty("--py", `${(((y - box.top) / box.height - 0.5) * PULL).toFixed(1)}px`);
      }
    };

    const move = (e: PointerEvent) => {
      last = e;
      root.dataset.pointer = "";
      if (!frame) frame = requestAnimationFrame(update);
    };
    const leave = () => {
      delete root.dataset.pointer;
      settle(tilted, "--rx", "--ry");
      settle(pulled, "--px", "--py");
      tilted = pulled = null;
    };

    addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}
