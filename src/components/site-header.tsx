"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

/**
 * The bar at the top: just the name, Sign in and Book a demo. At the top of the page it has no
 * background, so it sits on the blue hero in white; once the reader scrolls it becomes a white
 * floating bar with a soft shadow.
 */
export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      style={{ viewTransitionName: "site-bar" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
    >
      <div className="wrap">
        <div
          className={`pointer-events-auto flex h-16 items-center justify-between gap-4 rounded-2xl px-3 transition-[background-color,box-shadow,color] duration-300 sm:h-[4.5rem] sm:px-4 ${
            scrolled ? "bg-canvas/95 text-ink shadow-[0_10px_30px_-12px_rgb(11_18_48/0.25)] backdrop-blur-lg" : "text-white"
          }`}
        >
          <Logo className="text-[1.3rem] sm:text-[2.1rem]" />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/billing"
              aria-label="Sample billing"
              className={`inline-flex min-h-11 items-center rounded-xl px-1 text-center text-xs font-semibold transition-colors sm:px-4 sm:text-[0.95rem] ${
                scrolled ? "hover:bg-tint" : "hover:bg-white/15"
              }`}
            >
              <span className="sm:hidden">Billing</span><span className="hidden sm:inline">Sample billing</span>
            </Link>
            <a
              href={signInUrl}
              className={`hidden rounded-xl px-4 py-2 text-[0.95rem] font-semibold transition-colors sm:inline ${
                scrolled ? "hover:bg-tint" : "hover:bg-white/15"
              }`}
            >
              Sign in
            </a>
            <Link
              href="/#demo"
              className={`inline-flex min-h-11 items-center rounded-xl px-2 text-[0.75rem] font-bold transition-colors sm:px-5 sm:text-[0.95rem] ${
                scrolled ? "bg-brand text-white hover:bg-[#1c3fd6]" : "bg-white text-ink hover:bg-white/90"
              }`}
            >
              Book a demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
