"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DayMoment } from "./day-moments";
import s from "./steps-story.module.css";

type Step = { label?: string; time?: string; image: string; title: string; text: string; tone: string };

/**
 * The week (or any run of steps) told while scrolling: the picture stays pinned on one side and
 * changes as each step passes the middle of the screen, and a line fills as the story goes on. On
 * phones each step simply carries its own picture.
 */
export function StepsStory({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={s.story} style={{ "--progress": (active + 1) / steps.length } as React.CSSProperties}>
      <div className={s.stage} aria-hidden="true">
        {/* The light of the day: dawn on Monday, the dark of 2 am on Thursday, gold on Friday. */}
        <div className={s.glow} data-day={key(steps[active], active)} />
        <ol className={s.week}>
          {steps.map((st, i) => (
            <li key={st.title} data-on={i === active || undefined} data-done={i < active || undefined}>
              {st.label ?? i + 1}
            </li>
          ))}
        </ol>
        {steps.map((st, i) => (
          <Image
            key={st.image}
            src={st.image}
            alt=""
            width={900}
            height={900}
            sizes="(max-width: 900px) 80vw, 42vw"
            className={s.art}
            data-on={i === active || undefined}
          />
        ))}
        <span className={s.floor} />
        <div className={s.moments}>
          {steps.map((st, i) => (
            <div key={st.title} className={s.momentSlot}>
              <DayMoment day={key(st, i)} on={i === active} />
            </div>
          ))}
        </div>
      </div>

      <ol className={s.steps}>
        <span className={s.line} aria-hidden="true">
          <i />
        </span>
        {steps.map((st, i) => (
          <li
            key={st.title}
            ref={(el) => {
              items.current[i] = el;
            }}
            data-index={i}
            data-on={i === active || undefined}
            data-tone={st.tone}
            className={s.step}
          >
            <span className={s.when}>
              <span className={s.num}>{st.label ?? String(i + 1).padStart(2, "0")}</span>
              {st.time && <span className={s.time}>{st.time}</span>}
            </span>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
            <Image src={st.image} alt="" width={900} height={900} sizes="80vw" className={s.inlineArt} />
            <div className={s.inlineMoment}>
              <DayMoment day={key(st, i)} on={i <= active} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The day a step stands for ("mon" to "fri"), which picks its light and its moment. */
function key(st: Step, i: number) {
  return (st.label ?? String(i)).toLowerCase();
}
