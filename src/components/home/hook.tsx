"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { HOOK } from "@/lib/content";
import s from "./hook.module.css";

type Phase = "idle" | "running" | "done";
const STEP_MS = 750;

/**
 * The hook under the hero: pick a document and watch Aptilune turn it into a course, a voice and a
 * tutor. It plays once by itself the first time it comes into view; after that the reader drives it.
 */
export function Hook() {
  const [doc, setDoc] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const d = HOOK.docs[doc];
  const steps = HOOK.steps;

  // The first time the machine is properly in view, it runs by itself.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setPhase((p) => (p === "idle" ? "running" : p));
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // While running, the checklist ticks along; the last tick finishes it.
  useEffect(() => {
    if (phase !== "running") return;
    const t = setTimeout(() => {
      if (step >= steps.length - 1) setPhase("done");
      else setStep((n) => n + 1);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [phase, step, steps.length]);

  const start = (i: number) => {
    setDoc(i);
    setStep(0);
    setRun((r) => r + 1);
    setPhase("running");
  };

  const at = phase === "done" ? steps.length : phase === "running" ? step : -1;

  return (
    <div ref={ref} className={s.machine} data-phase={phase} data-tone={d.tone}>
      {/* 1. The document */}
      <div className={s.side}>
        <p className={s.label}>
          <b>1</b> Pick a document
        </p>
        <div className={s.picks} role="group" aria-label="Sample documents">
          {HOOK.docs.map((x, i) => (
            <button
              key={x.name}
              type="button"
              className={s.pick}
              data-tone={x.tone}
              aria-pressed={i === doc}
              onClick={() => start(i)}
            >
              <Icon name={x.icon} className="size-4" />
              {x.short}
            </button>
          ))}
        </div>
        <div className={s.paper} key={`p${run}`} aria-hidden="true">
          <i />
          <i />
          <div className={s.sheet}>
            <span className={s.band} />
            <strong>{d.name}</strong>
            <small>{d.meta}</small>
            {Array.from({ length: 7 }, (_, i) => (
              <em key={i} style={{ width: `${92 - ((i * 23) % 40)}%` }} />
            ))}
          </div>
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={s.flyer} style={{ "--k": i } as React.CSSProperties} />
          ))}
        </div>
        <p className={s.caption}>{d.reality}</p>
      </div>

      {/* 2. Aptilune at work */}
      <div className={s.core}>
        <button type="button" className={s.go} onClick={() => start(doc)} aria-label={`Teach the ${d.name}`}>
          <span className={s.ring} />
          <Icon name={phase === "done" ? "check" : "sparkles"} className="size-7" />
        </button>
        <span className={s.goText}>{phase === "done" ? "Done. Run it again?" : phase === "running" ? "Teaching…" : "Teach it"}</span>
        <ol className={s.steps} aria-live="polite">
          {steps.map((t, i) => (
            <li key={t} data-state={i < at ? "done" : i === at ? "now" : undefined}>
              <span />
              {t}
            </li>
          ))}
        </ol>
      </div>

      {/* 3. What people get */}
      <div className={s.side}>
        <p className={s.label}>
          <b>2</b> What your people get
        </p>
        <div className={s.result} key={`r${run}`}>
          <div className={s.card} data-on={at >= 2 || undefined}>
            <p className={s.cardHead}>
              <Icon name="book" className="size-4" /> {d.lessons} short lessons
            </p>
            <ul className={s.lessons}>
              {d.titles.map((t, i) => (
                <li key={t}>
                  <span>{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className={s.chips} data-on={at >= 3 || undefined}>
            <span>
              <Icon name="volume" className="size-4" /> Taught out loud
            </span>
            <span>
              <Icon name="check" className="size-4" /> {d.questions} practice questions
            </span>
          </div>
          <div className={s.chat} data-on={at >= 4 || undefined}>
            <p className={s.q}>{d.ask}</p>
            <p className={s.a}>
              {d.answer}
              <span className={s.src}>
                <Icon name="book" className="size-3" /> {d.source}
              </span>
            </p>
          </div>
        </div>
        <div className={s.after} data-on={phase === "done" || undefined}>
          <span className={s.wait}>
            <Icon name="shield" className="size-4" /> Waiting for your approval
          </span>
          <Link href="/#try" className={s.tryLink}>
            Try a real lesson <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
