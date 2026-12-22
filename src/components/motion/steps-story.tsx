"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./steps-story.module.css";

type Step = { image: string; title: string; text: string; tone: string };

/**
 * "How it works" as a short story told while scrolling: the picture stays pinned on one side and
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
        <div className={s.glow} data-tone={steps[active].tone} />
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
            <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
            <Image src={st.image} alt="" width={900} height={900} sizes="80vw" className={s.inlineArt} />
          </li>
        ))}
      </ol>
    </div>
  );
}
