"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { LineArt } from "./line-art";
import s from "./hero-stage.module.css";

/** The screens the app window cycles through, and how long each stays (ms). */
const SCREENS = [
  { id: "read", ms: 3600 },
  { id: "teach", ms: 4200 },
  { id: "ask", ms: 4200 },
] as const;

/** Live notes from people using it, each with their photo. */
const NOTES = [
  { img: "/people/person-priya.webp", who: "Priya", what: "approved the course", when: "11:40 am", at: "a" },
  { img: "/people/person-daniel.webp", who: "Daniel", what: "passed · 92%", when: "Fri 4:55 pm", at: "b" },
  { img: "/people/person-ama.webp", who: "Ama", what: "asked the tutor", when: "2:04 am", at: "c" },
] as const;

/**
 * The stage beside the hero's headline: the AI core (a living field of points) behind, a glass
 * window of the real product in front, and notes from people using it floating around. The whole
 * stage leans a little towards the pointer.
 */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [screen, setScreen] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      setScreen((i) => (i + 1) % SCREENS.length);
      setRound((r) => r + 1);
    }, SCREENS[screen].ms);
    return () => window.clearTimeout(t);
  }, [screen]);

  // Lean towards the pointer.
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const id = SCREENS[screen].id;
  return (
    <div ref={ref} className={s.stage}>
      <LineArt hero shapes={["globe", "book", "cards"]} className={s.core} />

      <div className={s.window} role="img" aria-label="The Aptilune app: reading a handbook, teaching a lesson and answering a question">
        <div className={s.chrome}>
          <span className={s.lights}>
            <i />
            <i />
            <i />
          </span>
          <span className={s.url}>learn.harbour.example</span>
        </div>
        <div className={s.tabs} aria-hidden="true">
          {SCREENS.map((sc, i) => (
            <span key={sc.id} data-on={i === screen || undefined}>
              {["Build", "Learn", "Ask"][i]}
            </span>
          ))}
        </div>
        <div className={s.screen} key={round} aria-hidden="true">
          {id === "read" && <Read />}
          {id === "teach" && <Teach />}
          {id === "ask" && <Ask />}
        </div>
      </div>

      {NOTES.map((n, i) => (
        <div key={n.who} className={s.note} data-at={n.at} style={{ "--i": i } as React.CSSProperties}>
          <Image src={n.img} alt="" width={96} height={96} sizes="48px" className={s.face} />
          <span>
            <strong>{n.who}</strong> {n.what}
            <small>{n.when}</small>
          </span>
        </div>
      ))}
    </div>
  );
}

function Read() {
  return (
    <div className={s.pad}>
      <p className={s.label}>
        <span className={s.spin} /> Reading safety-handbook.pdf
      </p>
      <div className={s.meter}>
        <i />
      </div>
      <p className={s.meta}>
        <span>80 pages</span>
        <span>36 key rules found</span>
      </p>
      <ul className={s.found}>
        {["Lift with your legs", "Edges before weight", "Spotter over 25\u00a0kg", "Clear the bay first"].map((t, i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties}>
            <Icon name="sparkles" className="size-3.5" /> {t}
          </li>
        ))}
      </ul>
      <p className={s.next}>Drafting 5 lessons…</p>
    </div>
  );
}

function Teach() {
  const words = "A load can tip long before it’s too heavy. Check the edges first.".split(" ");
  return (
    <div className={s.pad}>
      <p className={s.label}>Lesson 3 · Pallets and edges</p>
      <div className={s.voice}>
        <span className={s.avatar}>M</span>
        <span>
          <strong>Maya</strong>
          <small>AI instructor · speaking</small>
        </span>
        <span className={s.wave}>
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </span>
      </div>
      <p className={s.captions}>
        {words.map((w, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>
            {w}{" "}
          </span>
        ))}
      </p>
      <div className={s.progress}>
        <span>Lesson 3 of 5</span>
        <i>
          <b />
        </i>
      </div>
    </div>
  );
}

function Ask() {
  return (
    <div className={s.pad}>
      <p className={s.label}>Ask the tutor · 2:04 am</p>
      <p className={s.q}>Does the edge of a load matter more than its weight?</p>
      <p className={s.a}>
        Often, yes. A load can tip long before it’s too heavy, so check the edges first.
        <span className={s.src}>
          <Icon name="book" className="size-3" /> Safety handbook, page 12
        </span>
      </p>
    </div>
  );
}
