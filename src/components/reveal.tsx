"use client";

import { useEffect, useRef } from "react";

/**
 * Something that rises gently into place the first time it scrolls into view (globals.css).
 * `delay` staggers the items of a row, in seconds, and `tilt` makes a card swing up into place and
 * lean towards the pointer (globals.css, "Motion").
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
  tilt = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  tilt?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already on screen when the page opens, or no way to watch it: show it straight away.
    if (!("IntersectionObserver" in window) || el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.reveal = "shown";
      return;
    }
    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      // Starts a little before it scrolls in, so nothing is still faded when it arrives.
      { rootMargin: "0px 0px 12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={className}
      data-tilt={tilt || undefined}
      style={delay ? ({ "--delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
