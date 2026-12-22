"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import s from "./course-film.module.css";

/** The film's moments, and how long each stays on screen, in milliseconds. */
const MOMENTS = [
  { label: "Reading your PDF", ms: 2400 },
  { label: "Finding the lessons", ms: 1800 },
  { label: "Building modules", ms: 2400 },
  { label: "Recording the narration", ms: 2800 },
  { label: "Adding practice", ms: 2600 },
  { label: "Course ready", ms: 3600 },
];
const MODULES = ["Loading bay basics", "Moving pallets safely", "Final check"];
const ANSWERS = ["Yes, if it’s light", "Only with a spotter", "Never on your own"];
const CONFETTI = Array.from({ length: 22 }, (_, i) => i);

/**
 * "Watch a course get built": a short film, made of the page itself rather than a video, so it stays
 * sharp at any size. A PDF is read, its ideas flow across, modules appear, a lesson is narrated, a
 * question is answered and a certificate pops out. It plays only while it is on screen, and people
 * who ask for less motion see the finished course.
 */
export function CourseFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(MOMENTS.length - 1);
  const [playing, setPlaying] = useState(false);

  // Plays while on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Moves from one moment to the next, and starts again after the last.
  useEffect(() => {
    if (!playing) return;
    let current = 0;
    let timer = 0;
    const next = () => {
      setStep(current);
      timer = window.setTimeout(() => {
        current = (current + 1) % MOMENTS.length;
        next();
      }, MOMENTS[current].ms);
    };
    next();
    return () => window.clearTimeout(timer);
  }, [playing]);

  // Every moment reached so far, for the CSS: data-at="0 1 2".
  const at = Array.from({ length: step + 1 }, (_, i) => i).join(" ");
  const done = step === MOMENTS.length - 1;

  return (
    <div ref={ref} className={s.film} data-at={at} data-step={step} aria-label="A course being built from a PDF" role="img">
      <div className={s.bar}>
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.title}>Aptilune course studio</span>
        <span className={s.status} data-done={done || undefined}>
          {done ? <Icon name="check" className="size-3.5" /> : <span className={s.spinner} />}
          {MOMENTS[step].label}
        </span>
      </div>

      <div className={s.body}>
        {/* The PDF, being read. */}
        <div className={s.doc}>
          <div className={s.docHead}>
            <span className={s.pdf}>PDF</span>
            Safety handbook
          </div>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={s.line} style={{ "--i": i, width: `${[92, 78, 85, 60, 88, 70, 94, 66, 80][i]}%` } as React.CSSProperties} />
          ))}
          <span className={s.scan} />
        </div>

        {/* Its ideas, flowing across. */}
        <svg className={s.flow} viewBox="0 0 120 200" preserveAspectRatio="none" aria-hidden="true">
          <path id="film-flow" d="M0 100C40 100 50 40 120 40M0 100C40 100 60 100 120 100M0 100C40 100 50 160 120 160" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} r="3.2" className={s.spark} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </svg>

        {/* The course, taking shape. */}
        <div className={s.course}>
          <div className={s.modules}>
            <p className={s.courseName}>Safety at the loading bay</p>
            <span className={s.skeleton} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <ol>
              {MODULES.map((m, i) => (
                <li key={m} style={{ "--i": i } as React.CSSProperties}>
                  <span className={s.num}>{i + 1}</span>
                  {m}
                  <span className={s.tick}>
                    <Icon name="check" className="size-3" />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className={s.stage}>
            <div className={s.waiting}>
              <Icon name="sparkles" className="size-5" />
              Your first lesson appears here
            </div>
            <div className={s.lesson}>
              <span className={s.face}>
                <Image src="/art-v5/robot-face.webp" alt="" width={256} height={256} sizes="4rem" />
              </span>
              <div>
                <p className={s.small}>Lesson 2 · Moving pallets safely</p>
                <p className={s.big}>“The edge matters more than the weight.”</p>
                <span className={s.wave}>
                  {Array.from({ length: 22 }, (_, i) => (
                    <i key={i} style={{ "--i": i } as React.CSSProperties} />
                  ))}
                </span>
              </div>
            </div>

            <div className={s.quiz}>
              <p className={s.big}>Can you move an overhanging pallet on your own?</p>
              <ul>
                {ANSWERS.map((a, i) => (
                  <li key={a} data-right={i === 2 || undefined}>
                    {a}
                    {i === 2 && <Icon name="check" className="size-3.5" />}
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.cert}>
              <span className={s.medal}>
                <Icon name="star" className="size-6" />
              </span>
              <div>
                <p className={s.small}>Certificate of completion</p>
                <p className={s.big}>Daniel · Safety at the loading bay</p>
                <p className={s.score}>
                  Score <b className={s.count} />%
                </p>
              </div>
              {CONFETTI.map((i) => (
                <i key={i} className={s.confetti} style={{ "--i": i } as React.CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={s.progress}>
        <i style={{ width: `${((step + 1) / MOMENTS.length) * 100}%` }} />
      </div>
    </div>
  );
}
