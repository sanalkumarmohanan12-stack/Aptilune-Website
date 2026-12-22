import { Icon } from "@/components/icons";
import { Confetti } from "./confetti";
import s from "./day-moments.module.css";

/**
 * A small, live piece of the product for each day of the week (steps-story.tsx), laid over the
 * day's picture. Each one plays when its day comes round (`on`), and ends in a still frame, so it
 * also reads when motion is reduced.
 */
export function DayMoment({ day, on }: { day: string; on: boolean }) {
  return (
    <div className={s.moment} data-on={on || undefined} data-day={day} aria-hidden="true">
      {day === "mon" && <Monday />}
      {day === "tue" && <Tuesday />}
      {day === "wed" && <Wednesday />}
      {day === "thu" && <Thursday />}
      {day === "fri" && <Friday on={on} />}
    </div>
  );
}

/** The handbook goes in: three messy files are read, one after another. */
function Monday() {
  const files = ["safety-handbook.pdf", "induction-slides.pptx", "pallet-policy-2019.docx"];
  return (
    <div className={s.card}>
      <p className={s.head}>
        <Icon name="sparkles" className="size-3.5" /> Reading your material
      </p>
      <ul className={s.files}>
        {files.map((f, i) => (
          <li key={f} style={{ "--i": i } as React.CSSProperties}>
            <span className={s.fileIcon} />
            <span className={s.fileName}>{f}</span>
            <span className={s.fileBar}>
              <i />
            </span>
            <Icon name="check" className={`size-3.5 ${s.tick}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** By lunch, a course: lessons appear, then Priya's approval is stamped on. */
function Tuesday() {
  const lessons = ["Lifting, the right way", "The loading bay", "Pallets and edges", "Final check"];
  return (
    <div className={s.card}>
      <p className={s.head}>
        <Icon name="book" className="size-3.5" /> Safety at the loading bay
      </p>
      <ol className={s.lessons}>
        {lessons.map((l, i) => (
          <li key={l} style={{ "--i": i } as React.CSSProperties}>
            <span>{i + 1}</span>
            {l}
          </li>
        ))}
      </ol>
      <span className={s.stamp}>
        <Icon name="check" className="size-3.5" /> Approved by Priya
      </span>
    </div>
  );
}

/** On the bus: Maya teaches out loud. */
function Wednesday() {
  return (
    <div className={`${s.card} ${s.row}`}>
      <span className={s.avatar}>M</span>
      <span className={s.col}>
        <strong>Maya · Lesson 3</strong>
        <small>Pallets and edges · 7 min</small>
      </span>
      <span className={s.wave}>
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </span>
    </div>
  );
}

/** 2 am: a question goes in, and an answer comes back with its page. */
function Thursday() {
  return (
    <div className={s.chat}>
      <p className={s.ask}>Does the edge of a load matter more than its weight?</p>
      <p className={s.dots}>
        <i />
        <i />
        <i />
      </p>
      <p className={s.answer}>
        Often, yes. A load can tip long before it’s too heavy, so check the edges first.
        <span className={s.source}>
          <Icon name="book" className="size-3" /> Handbook, page 12
        </span>
      </p>
    </div>
  );
}

/** Friday: the certificate, and the whole group done. */
function Friday({ on }: { on: boolean }) {
  return (
    <>
      {on && <Confetti />}
      <div className={s.cert}>
        <span className={s.seal}>
          <Icon name="star" className="size-4" />
        </span>
        <span className={s.col}>
          <small>Certificate of completion</small>
          <strong>Daniel · Safety at the loading bay</strong>
          <small className={s.score}>Score 92%</small>
        </span>
      </div>
      <div className={`${s.card} ${s.group}`}>
        <span className={s.ticks}>
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </span>
        <small>12 of 12 new starters ready</small>
      </div>
    </>
  );
}
