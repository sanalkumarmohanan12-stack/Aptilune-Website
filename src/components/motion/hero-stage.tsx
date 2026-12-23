"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import s from "./hero-stage.module.css";

/** The three things Aptilune does, in turn, and how long each plays (ms). */
const SCREENS = [
  { id: "build", tab: "Build", ms: 5600 },
  { id: "learn", tab: "Learn", ms: 5200 },
  { id: "ask", tab: "Ask", ms: 5000 },
] as const;
type ScreenId = (typeof SCREENS)[number]["id"];

const LESSONS = [
  { t: "Lifting, the right way", m: "4 min", c: "blue" },
  { t: "The loading bay", m: "6 min", c: "red" },
  { t: "Pallets and edges", m: "5 min", c: "yellow" },
  { t: "When to stop the line", m: "3 min", c: "green" },
  { t: "Final check", m: "8 questions", c: "orange" },
] as const;

/**
 * The hero's moving picture of the product. A bright white app window plays the three things
 * Aptilune does (it builds a course from a handbook, teaches it out loud, and answers questions
 * from the handbook) while colourful pieces fly in around it for each one: the PDF going in, the
 * learner on the bus, the question at 2 am. Big soft rings turn slowly behind, and the whole stage
 * leans a little towards the pointer.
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

  const id: ScreenId = SCREENS[screen].id;
  return (
    <div ref={ref} className={s.stage} data-screen={id}>
      {/* Soft rings and drifting dots behind everything. */}
      <div className={s.rings} aria-hidden="true">
        <i />
        <i />
        <i />
        <b data-c="yellow" />
        <b data-c="red" />
        <b data-c="green" />
        <b data-c="white" />
      </div>

      <div className={s.scene}>
        {/* The pieces around the window, one set per screen. */}
        <div className={s.sat} data-for="build" data-show={id === "build" || undefined} aria-hidden="true">
          <div className={s.pdf}>
            <span className={s.pdfTag}>PDF</span>
            <i />
            <i />
            <i />
            <i />
            <i />
            <small>safety-handbook.pdf</small>
          </div>
          <div className={s.spark}>
            <Icon name="sparkles" className="size-6" />
          </div>
        </div>

        <div className={s.sat} data-for="learn" data-show={id === "learn" || undefined} aria-hidden="true">
          <div className={s.person}>
            <Image src="/people/person-daniel.webp" alt="" width={96} height={96} sizes="56px" />
            <span>
              <strong>Daniel</strong>
              <small>On the bus · 7:50 am</small>
            </span>
            <Icon name="volume" className="size-4" />
          </div>
          <div className={s.pill} data-c="green">
            <Icon name="check" className="size-4" /> Quick check passed
          </div>
        </div>

        <div className={s.sat} data-for="ask" data-show={id === "ask" || undefined} aria-hidden="true">
          <div className={s.person}>
            <Image src="/people/person-ama.webp" alt="" width={96} height={96} sizes="56px" />
            <span>
              <strong>Ama</strong>
              <small>Asked at 2:04 am</small>
            </span>
            <Icon name="moon" className="size-4" />
          </div>
          <div className={s.pill} data-c="yellow">
            <Icon name="book" className="size-4" /> Answer from page 12
          </div>
        </div>

        {/* Always there: who's ready. */}
        <div className={s.ready} aria-hidden="true">
          <svg viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" />
            <circle cx="22" cy="22" r="18" pathLength="100" />
          </svg>
          <span>
            <strong>12 of 12</strong>
            <small>new starters ready</small>
          </span>
        </div>

        <div className={s.window} role="img" aria-label="The Aptilune app building a course from a handbook, teaching it, and answering a question">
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
                {sc.tab}
              </span>
            ))}
          </div>
          <div className={s.screen} key={round} aria-hidden="true">
            {id === "build" && <Build />}
            {id === "learn" && <Learn />}
            {id === "ask" && <Ask />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Build() {
  return (
    <div className={s.pad}>
      <div className={s.file}>
        <span className={s.fileIcon}>PDF</span>
        <span className={s.fileName}>
          <strong>safety-handbook.pdf</strong>
          <small>
            <span className={s.reading}>Reading 80 pages…</span>
            <span className={s.found}>36 key rules found</span>
          </small>
        </span>
        <span className={s.bar}>
          <i />
        </span>
      </div>
      <p className={s.heading}>Your course · 5 lessons</p>
      <ul className={s.lessons}>
        {LESSONS.map((l, i) => (
          <li key={l.t} style={{ "--i": i } as React.CSSProperties}>
            <span className={s.num} data-c={l.c}>
              {i + 1}
            </span>
            <span className={s.lessonTitle}>{l.t}</span>
            <small>{l.m}</small>
          </li>
        ))}
      </ul>
      <p className={s.approved}>
        <Icon name="check" className="size-3.5" /> Approved by Priya
      </p>
    </div>
  );
}

function Learn() {
  const words = "A load can tip long before it’s too heavy. Check the edges first.".split(" ");
  return (
    <div className={s.pad}>
      <p className={s.heading}>Lesson 3 · Pallets and edges</p>
      <div className={s.player}>
        <span className={s.maya}>
          <span>M</span>
        </span>
        <span className={s.wave}>
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </span>
        <span className={s.playerName}>
          <strong>Maya</strong> · AI instructor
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
      <p className={s.heading}>Ask the tutor</p>
      <div className={s.chat}>
        <p className={s.q}>Does the edge of a load matter more than its weight?</p>
        <p className={s.typing}>
          <i />
          <i />
          <i />
        </p>
        <p className={s.a}>
          Often, yes. A load can tip long before it’s too heavy, so check the edges first.
          <span className={s.src}>
            <Icon name="book" className="size-3" /> Safety handbook, page 12
          </span>
        </p>
      </div>
    </div>
  );
}
