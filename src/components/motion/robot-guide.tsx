"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/icons";
import s from "./robot-guide.module.css";

type Pose = "wave" | "point" | "cheer" | "think" | "read";

const POSES: Record<Pose, string> = {
  wave: "/art-v5/robot-wave.webp",
  point: "/art-v5/robot-point.webp",
  cheer: "/art-v5/robot-cheer.webp",
  think: "/art-v5/robot-think.webp",
  read: "/art-v5/robot-read.webp",
};

/** What the guide says beside each part of the page, keyed by the part's data-guide value. */
const LINES: Record<string, { pose: Pose; say: string }> = {
  hero: { pose: "wave", say: "Hi! I’m the tutor inside every Aptilune course." },
  how: { pose: "point", say: "Blink and you’ll miss it. That PDF is already a course." },
  features: { pose: "think", say: "I only answer from your pages. Scout’s honour." },
  examples: { pose: "read", say: "I’ve been to a loading bay at 6 am. Twice." },
  try: { pose: "point", say: "Go on, get one wrong. I’ll explain it nicely." },
  yours: { pose: "wave", say: "New logo? I’ll wear it." },
  trust: { pose: "think", say: "Your content stays yours. I just read it." },
  demo: { pose: "cheer", say: "Bring a document. I’ll do the rest!" },
  faq: { pose: "read", say: "Ask me anything. Well, start with these." },
};

const noop = () => () => {};

/**
 * The coral robot that keeps the visitor company: it sits in a glowing bubble at the corner of the
 * screen, changes pose for each part of the page and says a line about it. It can be closed, and
 * stays closed for the visit.
 */
export function RobotGuide() {
  const [at, setAt] = useState("hero");
  const [closedNow, setClosedNow] = useState(false);
  // Closed earlier in this visit (read from the browser, so never on the server).
  const closedBefore = useSyncExternalStore(
    noop,
    () => Boolean(sessionStorage.getItem("guide-closed")),
    () => false,
  );
  // The part of the page where the guide last went quiet; anywhere else, it speaks.
  const [quietAt, setQuietAt] = useState<string | null>(null);
  const talking = quietAt !== at;

  useEffect(() => {
    const parts = [...document.querySelectorAll<HTMLElement>("[data-guide]")];
    // A part counts as "here" once it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAt(e.target.getAttribute("data-guide") ?? "hero");
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    parts.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  // A new line pops up for each part, then settles after a few seconds.
  useEffect(() => {
    const t = window.setTimeout(() => setQuietAt(at), 5200);
    return () => window.clearTimeout(t);
  }, [at]);

  if (closedNow || closedBefore) return null;
  const line = LINES[at] ?? LINES.hero;

  return (
    <aside className={s.guide} data-away={at === "hero" || undefined} aria-label="Aptilune tutor">
      <p key={at} className={s.say} data-talking={talking || undefined}>
        {line.say}
      </p>
      <a href="#demo" className={s.bubble} onMouseEnter={() => setQuietAt(null)}
        onMouseLeave={() => setQuietAt(at)} aria-label="Book a demo">
        {(Object.keys(POSES) as Pose[]).map((p) => (
          <Image
            key={p}
            src={POSES[p]}
            alt=""
            width={600}
            height={600}
            sizes="7rem"
            className={s.pose}
            data-on={p === line.pose || undefined}
          />
        ))}
      </a>
      <button
        type="button"
        className={s.close}
        aria-label="Hide the tutor"
        onClick={() => {
          sessionStorage.setItem("guide-closed", "1");
          setClosedNow(true);
        }}
      >
        <Icon name="close" className="size-3.5" />
      </button>
    </aside>
  );
}
