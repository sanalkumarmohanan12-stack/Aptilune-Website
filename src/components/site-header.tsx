"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import { Icon } from "./icons";
import { Logo } from "./logo";

/** The bar at the top: the name, the main sections, and a way to book a demo. */
export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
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

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  return (
    <header
      style={{ viewTransitionName: "site-bar" }}
      className={`fixed inset-x-0 top-0 z-50 text-ink transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-canvas/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-lg" : "bg-canvas"
      }`}
    >
      <div className="flex h-28 wrap items-center justify-between gap-6">
        <Logo className="text-[2.5rem] sm:text-[3.2rem]" />
        <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-xl px-4 py-2 text-[0.95rem] font-semibold text-muted transition-colors hover:bg-tint hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={signInUrl} className="hidden rounded-xl px-4 py-2 text-[0.95rem] font-semibold text-ink hover:bg-tint lg:inline">
            Sign in
          </a>
          <Link href="/#demo" className="btn hidden min-h-11 rounded-xl px-5 text-[0.95rem] sm:inline-flex">
            Book a demo
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close the menu" : "Open the menu"}
            className="grid size-11 place-items-center rounded-xl hover:bg-tint lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="site-menu" aria-label="Sections" className="wrap pb-6 lg:hidden">
          <div className="rounded-3xl border-2 border-line bg-surface p-3 shadow-xl shadow-black/10">
            <ul className="grid gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-semibold hover:bg-tint">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <a href={signInUrl} className="btn-quiet">
                Sign in
              </a>
              <Link href="/#demo" onClick={() => setOpen(false)} className="btn">
                Book a demo
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
