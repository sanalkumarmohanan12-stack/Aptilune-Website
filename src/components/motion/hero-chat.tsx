"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import s from "./hero-chat.module.css";

/** What happens, in order, and how long each part lasts in milliseconds. */
const PHASES = [
  { name: "ask", ms: 0 }, // typed out, its length set by the question
  { name: "think", ms: 1300 },
  { name: "answer", ms: 2600 },
  { name: "done", ms: 3400 },
  { name: "rest", ms: 700 },
] as const;
const TYPE_MS = 38;

/**
 * A tiny film over the hero scene: a learner asks the tutor a question, the tutor thinks, answers
 * with the page it came from, and the lesson is marked complete. It loops while on screen; people
 * who ask for less motion see the whole conversation at once.
 */
export function HeroChat({ ask, answer, done, source }: { ask: string; answer: string; done: string; source: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(3);
  const [typed, setTyped] = useState(ask.length);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let timer = 0;
    const run = (p: number) => {
      setPhase(p);
      if (p === 0) {
        let n = 0;
        const type = () => {
          setTyped(n);
          if (n++ < ask.length) timer = window.setTimeout(type, TYPE_MS);
          else timer = window.setTimeout(() => run(1), 500);
        };
        type();
        return;
      }
      timer = window.setTimeout(() => run((p + 1) % PHASES.length), PHASES[p].ms);
    };
    timer = window.setTimeout(() => run(0), 400);
    return () => window.clearTimeout(timer);
  }, [playing, ask]);

  const at = PHASES[phase].name;
  return (
    <div ref={ref} className={s.chat} data-phase={at} aria-hidden="true">
      <div className={`${s.bubble} ${s.ask}`}>
        <span className={s.icon}>
          <Icon name="mic" className="size-4" />
        </span>
        <span>
          {ask.slice(0, typed)}
          {at === "ask" && <i className={s.caret} />}
        </span>
      </div>

      <div className={`${s.bubble} ${s.reply}`}>
        <span className={`${s.icon} ${s.iconGold}`}>
          <Icon name="sparkles" className="size-4" />
        </span>
        {at === "think" ? (
          <span className={s.dots}>
            <i />
            <i />
            <i />
          </span>
        ) : (
          <span>
            {answer}
            <span className={s.source}>
              <Icon name="book" className="size-3" />
              {source}
            </span>
          </span>
        )}
      </div>

      <div className={`${s.bubble} ${s.done}`}>
        <span className={`${s.icon} ${s.iconMint}`}>
          <Icon name="check" className="size-4" />
        </span>
        <span>
          <b>{done}</b>
          <i className={s.bar}>
            <i />
          </i>
        </span>
      </div>
    </div>
  );
}
