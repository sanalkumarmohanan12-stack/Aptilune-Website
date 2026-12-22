"use client";

import { useEffect, useState } from "react";
import s from "./rotating-word.module.css";

/**
 * One word at the end of a headline that keeps changing: each new word rises in as the old one
 * lifts away. Screen readers hear the whole list once; people who ask for less motion see the first.
 */
export function RotatingWord({ words, className = "", delay = 1800, every = 2400 }: { words: readonly string[]; className?: string; delay?: number; every?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const tick = () => {
      setI((n) => (n + 1) % words.length);
      timer = window.setTimeout(tick, every);
    };
    timer = window.setTimeout(tick, delay + every);
    return () => window.clearTimeout(timer);
  }, [words.length, delay, every]);

  return (
    <span className={s.rotator}>
      <span className="sr-only">{words.join(", ")}</span>
      <span key={i} className={`${s.word} ${className}`} aria-hidden="true">
        {words[i]}
      </span>
    </span>
  );
}
