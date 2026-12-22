"use client";

import { useEffect, useRef } from "react";
import s from "./scroll-lit.module.css";

/**
 * A statement that lights up word by word as it is scrolled through. The text stays pinned in the
 * middle of the screen while its tall section passes, and each word brightens in turn. Words wrapped
 * in *stars* are painted in the accent colour, and `art` (a picture) fades in beside the text. With less motion, it is simply shown lit.
 */
export function ScrollLit({ text, art }: { text: string; art?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el?.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      // 0 when the section's top reaches the screen's middle, 1 when its bottom does.
      const p = (window.innerHeight * 0.55 - r.top) / Math.max(1, r.height - window.innerHeight * 0.45);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const words = text.split(" ");
  return (
    <div ref={ref} className={s.lit} style={{ "--n": words.length } as React.CSSProperties}>
      <div className={s.pin}>
      <p className={s.text}>
        {words.map((w, i) => {
          const painted = w.startsWith("*");
          const clean = w.replace(/\*/g, "");
          return (
            <span key={i}>
              <span className={`${s.word} ${painted ? `${s.painted} ${i % 2 ? "path-text" : "sunset-text"}` : ""}`} style={{ "--i": i } as React.CSSProperties}>
                {clean}
              </span>{" "}
            </span>
          );
        })}
      </p>
      {art && <div className={s.art}>{art}</div>}
      </div>
    </div>
  );
}
