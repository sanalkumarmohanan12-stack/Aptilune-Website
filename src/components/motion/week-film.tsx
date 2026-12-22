"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DayMoment } from "./day-moments";
import s from "./week-film.module.css";

type Day = { label: string; time: string; image: string; title: string; text: string };

/**
 * The week as a film strip: on wide screens the section pins to the screen and, as the page is
 * scrolled down, the days slide past from left to right while the sky changes with the time of day
 * (dawn, daylight, morning, the dark of 2 am, a golden Friday). Each day's live moment plays when it
 * reaches the middle. On phones and with less motion, the days simply stack.
 */
export function WeekFilm({ days }: { days: readonly Day[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      el.style.setProperty("--p", String(p));
      // When the days stack (phones), the one nearest the middle of the screen is the active one.
      const stacked = getComputedStyle(el).getPropertyValue("--stacked").trim() === "1";
      if (stacked) {
        const panels = [...el.querySelectorAll<HTMLElement>("[data-day]")];
        const mid = window.innerHeight / 2;
        let best = 0;
        panels.forEach((d, i) => {
          if (d.getBoundingClientRect().top < mid) best = i;
        });
        setActive(best);
      } else setActive(Math.round(p * (days.length - 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [days.length]);

  return (
    <div ref={ref} className={s.film} style={{ "--n": days.length } as React.CSSProperties}>
      <div className={s.viewport}>
        {/* One sky per day, crossfading as the week goes on. */}
        <div className={s.skies} aria-hidden="true">
          {days.map((d, i) => (
            <i key={d.label} className={s.sky} data-sky={d.label.toLowerCase()} data-on={i === active || undefined} />
          ))}
          <span className={s.stars} data-on={days[active]?.label.toLowerCase() === "thu" || undefined} />
        </div>

        <ol className={s.track}>
          {days.map((d, i) => {
            const key = d.label.toLowerCase();
            return (
              <li key={d.label} className={s.day} data-day={key} data-on={i === active || undefined}>
                <span className={s.giant} aria-hidden="true">
                  {d.label}
                </span>
                <div className={s.art}>
                  <Image src={d.image} alt="" width={900} height={900} sizes="(max-width: 900px) 90vw, 44vw" />
                </div>
                <div className={s.copy}>
                  <p className={s.when}>
                    <strong>{d.label}</strong> {d.time}
                  </p>
                  <h3>{d.title}</h3>
                  <p className={s.text}>{d.text}</p>
                  <DayMoment day={key} on={i === active} />
                </div>
              </li>
            );
          })}
        </ol>

        {/* Where we are in the week. */}
        <ol className={s.progress} aria-hidden="true">
          {days.map((d, i) => (
            <li key={d.label} data-on={i === active || undefined} data-done={i < active || undefined}>
              {d.label}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
