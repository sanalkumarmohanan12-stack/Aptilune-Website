"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import s from "./product-film.module.css";

/** The film's chapters: what Aptilune does, in the order it happens, and how long each plays (ms). */
const CHAPTERS = [
  { id: "read", label: "Reads your handbook", ms: 4600, pose: "read" },
  { id: "build", label: "Builds the course", ms: 4800, pose: "point" },
  { id: "teach", label: "Teaches it, out loud", ms: 5600, pose: "speak" },
  { id: "ask", label: "Answers at 2\u00a0am", ms: 4600, pose: "think" },
  { id: "track", label: "Shows who’s ready", ms: 5000, pose: "cheer" },
] as const;

const POSES = ["read", "point", "speak", "think", "cheer"] as const;

/**
 * The hero's film: what Aptilune does, told in five short chapters that play by themselves, made of
 * the page itself (not a video) so it stays sharp at any size. The robot travels through it as the
 * AI. It plays while on screen, the chapters below it can be picked, and people who ask for less
 * motion get the chapters without the movement.
 */
export function ProductFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const [ch, setCh] = useState(0);
  const [round, setRound] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // On to the next chapter when this one has played; back to the start after the last.
  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(() => {
      setCh((c) => (c + 1) % CHAPTERS.length);
      setRound((r) => r + 1);
    }, CHAPTERS[ch].ms);
    return () => window.clearTimeout(t);
  }, [ch, round, visible]);

  const chapter = CHAPTERS[ch];
  const go = (i: number) => {
    setCh(i);
    setRound((r) => r + 1);
  };

  return (
    <div ref={ref} className={s.film} data-ch={chapter.id} data-paused={!visible || undefined}>
      <div className={s.stage} role="img" aria-label={`Aptilune ${chapter.label.toLowerCase()}`}>
        <div className={s.backdrop} aria-hidden="true" />
        <p className={s.caption} key={`c${round}`}>
          <span>{String(ch + 1).padStart(2, "0")}</span>
          {chapter.label}
        </p>

        {/* The robot: the AI, moving to where the work is. */}
        <div className={s.robot} aria-hidden="true">
          {POSES.map((p) => (
            <Image
              key={p}
              src={`/art-v5/robot-${p}.webp`}
              alt=""
              width={600}
              height={600}
              sizes="20vw"
              preload={p === "read"}
              className={s.pose}
              data-on={p === chapter.pose || undefined}
            />
          ))}
        </div>

        <div className={s.scene} key={`s${round}`} aria-hidden="true">
          {chapter.id === "read" && <Read />}
          {chapter.id === "build" && <Build />}
          {chapter.id === "teach" && <Teach />}
          {chapter.id === "ask" && <Ask />}
          {chapter.id === "track" && <Track />}
        </div>
      </div>

      <ol className={s.chapters}>
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === ch || undefined}
              data-done={i < ch || undefined}
              style={{ "--ms": `${c.ms}ms` } as React.CSSProperties}
            >
              <span className={s.track}>
                <i key={i === ch ? `p${round}` : "idle"} />
              </span>
              {c.label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 1. A page of the handbook is scanned; key lines light up and fly off as ideas. */
function Read() {
  const lines = [92, 80, 88, 64, 90, 74, 86, 58, 82, 70, 88, 62];
  const lit = [2, 6, 9];
  const ideas = ["Lift with your legs", "Edges before weight", "Spotter over 25\u00a0kg"];
  return (
    <>
      <div className={s.pages}>
        <span className={s.pageBack} />
        <span className={s.pageBack} />
        <div className={s.page}>
          <p className={s.pageHead}>
            <span className={s.pdf}>PDF</span> Safety handbook <small>page 12 of 80</small>
          </p>
          {lines.map((w, i) => (
            <span
              key={i}
              className={s.line}
              data-lit={lit.includes(i) || undefined}
              style={{ width: `${w}%`, "--d": `${0.5 + (lit.indexOf(i) >= 0 ? lit.indexOf(i) * 0.7 : 0)}s` } as React.CSSProperties}
            />
          ))}
          <span className={s.scan} />
        </div>
      </div>
      <ul className={s.ideas}>
        {ideas.map((t, i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties}>
            <Icon name="sparkles" className="size-[1em]" />
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}

/** 2. The ideas become lessons, and a person approves the course. */
function Build() {
  const lessons = [
    { t: "Lifting, the right way", icon: "play" },
    { t: "The loading bay", icon: "play" },
    { t: "Pallets and edges", icon: "play" },
    { t: "Practice: 12 questions", icon: "check" },
    { t: "Final check", icon: "star" },
  ] as const;
  return (
    <div className={s.course}>
      <p className={s.courseHead}>
        <strong>Safety at the loading bay</strong>
        <small>5 lessons · narrated · drafted from your handbook</small>
      </p>
      <ol className={s.lessons}>
        {lessons.map((l, i) => (
          <li key={l.t} style={{ "--i": i } as React.CSSProperties}>
            <span className={s.lessonIcon}>
              <Icon name={l.icon} className="size-[1em]" />
            </span>
            {l.t}
            <span className={s.lessonTime}>{[4, 6, 5, 8, 6][i]} min</span>
          </li>
        ))}
      </ol>
      <div className={s.approveRow}>
        <span className={s.approve}>
          <span className={s.approveIdle}>Approve course</span>
          <span className={s.approveDone}>
            <Icon name="check" className="size-[1em]" /> Approved by Priya
          </span>
        </span>
        <span className={s.cursor}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 2l16 9-7 2-3 7z" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/** 3. On a phone: an AI instructor teaches out loud, then a question, answered wrong, then right. */
function Teach() {
  const words = "A load can tip long before it’s too heavy. Check the edges first.".split(" ");
  return (
    <>
      <div className={s.phone}>
        <div className={s.screen}>
          <p className={s.phoneTop}>
            <span>Lesson 3</span> Pallets and edges
          </p>
          <div className={s.speaker}>
            <span className={s.avatar}>M</span>
            <span className={s.rings} />
            <span>
              <strong>Maya</strong>
              <small>AI instructor</small>
            </span>
            <span className={s.wave}>
              {Array.from({ length: 8 }, (_, i) => (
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
          <div className={s.quiz}>
            <p>What do you check first?</p>
            <span className={s.optWrong}>The weight</span>
            <span className={s.optRight}>
              The edges <Icon name="check" className="size-[1em]" />
            </span>
            <small className={s.why}>Right. Edges tip a load before weight does.</small>
          </div>
        </div>
      </div>
      <ul className={s.badges}>
        <li style={{ "--i": 0 } as React.CSSProperties}>
          <Icon name="volume" className="size-[1em]" /> Read aloud
        </li>
        <li style={{ "--i": 1 } as React.CSSProperties}>
          <Icon name="check" className="size-[1em]" /> First try counts
        </li>
      </ul>
    </>
  );
}

/** 4. At 2 am, a question; the answer comes back with the page it came from. */
function Ask() {
  return (
    <div className={s.night}>
      <span className={s.moon} />
      <div className={s.phone}>
        <div className={`${s.screen} ${s.screenDark}`}>
          <p className={s.clock}>2:04</p>
          <p className={s.ask}>Does the edge of a load matter more than its weight?</p>
          <p className={s.typing}>
            <i />
            <i />
            <i />
          </p>
          <p className={s.answer}>
            Often, yes. A load can tip long before it’s too heavy, so check the edges first.
            <span className={s.source}>
              <Icon name="book" className="size-[1em]" /> Handbook, page 12
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

/** 5. The trainer's view: everyone's progress fills, a certificate is issued. */
function Track() {
  const people = ["Daniel", "Aisha", "Tomás", "Mei", "Kofi", "Sara"];
  return (
    <>
      <div className={s.board}>
        <p className={s.boardHead}>
          <strong>New starters · Safety at the loading bay</strong>
          <small>Harbour Logistics</small>
        </p>
        <ul>
          {people.map((p, i) => (
            <li key={p} style={{ "--i": i } as React.CSSProperties}>
              <span className={s.who}>{p[0]}</span>
              {p}
              <span className={s.bar}>
                <i />
              </span>
              <Icon name="check" className={`size-[1em] ${s.ok}`} />
            </li>
          ))}
        </ul>
        <p className={s.total}>
          <Icon name="users" className="size-[1em]" /> 12 of 12 ready
        </p>
      </div>
      <div className={s.cert}>
        <span className={s.seal}>
          <Icon name="star" className="size-[1.1em]" />
        </span>
        <small>Certificate of completion</small>
        <strong>Daniel</strong>
        <small>Safety at the loading bay · 92%</small>
      </div>
      <span className={s.burst}>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ "--a": `${i * 20}deg`, "--i": i } as React.CSSProperties} />
        ))}
      </span>
    </>
  );
}
