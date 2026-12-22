import type { CSSProperties } from "react";
import { FOLLOW_UPS, type Lesson, type StageId } from "@/lib/home";
import { NightSky } from "./night-sky";
import s from "./lesson-scene.module.css";

/*
 * The learning canvas beside each sample lesson: an animated picture of the idea being taught, of the
 * question being answered, and of the follow-up conversation. Drawn on a 320 by 240 grid that scales
 * to fit the canvas.
 */

const MINT = "#8ff2cf";
const LAVENDER = "#ffc2a6";
const LINE = "#d4cfe3";
const delay = (seconds: number): CSSProperties => ({
  animationDelay: `${seconds}s`,
});

export function LessonScene({
  lesson,
  stage,
  answer,
  followUp,
}: {
  lesson: Lesson;
  stage: StageId;
  answer: number | null;
  followUp: (typeof FOLLOW_UPS)[number]["id"] | null;
}) {
  return (
    <>
      <div className={s.sky}>
        <NightSky count={45} seed={lesson.id.length * 13} />
      </div>
      <svg
        className={s.path}
        viewBox="0 0 320 110"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-10 105 C 80 95, 90 40, 170 52 S 270 20, 330 8"
          fill="none"
          stroke={MINT}
          strokeWidth="10"
          opacity="0.18"
        />
        <path
          d="M-10 105 C 80 95, 90 40, 170 52 S 270 20, 330 8"
          fill="none"
          stroke={MINT}
          strokeWidth="1.5"
        />
      </svg>
      <div className={s.stage} aria-hidden="true">
        <svg
          viewBox="0 0 320 240"
          key={`${lesson.id}-${stage}-${answer}-${followUp}`}
        >
          {stage === "learn" && lesson.id === "ai" && <AiIdea />}
          {stage === "learn" && lesson.id === "data" && <DataIdea />}
          {stage === "learn" && lesson.id === "product" && <ProductIdea />}
          {stage === "practice" && <Practice lesson={lesson} answer={answer} />}
          {stage === "reflect" && <FollowUp followUp={followUp} />}
        </svg>
      </div>
    </>
  );
}

/** AI at work: your prompt goes in, AI drafts an answer, and you check it before it is used. */
function AiIdea() {
  return (
    <>
      <g className={s.rise}>
        <rect
          className={s.card}
          x="10"
          y="40"
          width="126"
          height="80"
          rx="10"
        />
        <text className={s.label} x="22" y="60">
          YOUR PROMPT
        </text>
        {[96, 82, 58].map((w, i) => (
          <rect
            key={w}
            className={s.type}
            style={delay(0.35 + i * 0.3)}
            x="22"
            y={70 + i * 13}
            width={w}
            height="6"
            rx="3"
            fill={LINE}
            opacity="0.75"
          />
        ))}
      </g>
      <path
        className={s.flow}
        d="M136 80 C 155 80, 165 80, 184 80"
        fill="none"
        stroke={MINT}
        strokeWidth="1.6"
      />
      <g className={s.rise} style={delay(1.1)}>
        <rect
          className={s.card}
          x="184"
          y="22"
          width="126"
          height="122"
          rx="10"
        />
        <path
          d="M201 38c.6 3.4 2.2 5 5.6 5.6-3.4.6-5 2.2-5.6 5.6-.6-3.4-2.2-5-5.6-5.6 3.4-.6 5-2.2 5.6-5.6Z"
          fill={LAVENDER}
        />
        <text className={s.label} x="212" y="47">
          AI DRAFT
        </text>
        {[98, 88, 100, 70, 84].map((w, i) => (
          <rect
            key={i}
            className={s.type}
            style={delay(1.4 + i * 0.25)}
            x="196"
            y={60 + i * 14}
            width={w}
            height="6"
            rx="3"
            fill={LAVENDER}
            opacity="0.55"
          />
        ))}
      </g>
      <path
        className={s.draw}
        style={delay(2.6)}
        pathLength={100}
        d="M247 144 C 247 160, 230 168, 214 172"
        fill="none"
        stroke={MINT}
        strokeWidth="1.4"
        strokeDasharray="100"
      />
      <g className={s.pop} style={delay(2.9)}>
        <rect
          x="72"
          y="160"
          width="150"
          height="34"
          rx="17"
          fill="rgb(143 242 207 / 0.12)"
          stroke={MINT}
          strokeOpacity="0.6"
        />
        <circle cx="92" cy="177" r="9" fill={MINT} />
        <path
          d="M87.5 177.5l3 3 6-6.5"
          fill="none"
          stroke="#121731"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text className={s.text} x="108" y="181">
          Checked by you
        </text>
      </g>
      <circle
        className={s.pulse}
        style={delay(3.3)}
        cx="92"
        cy="177"
        r="9"
        fill="none"
        stroke={MINT}
      />
    </>
  );
}

/** Everyday data care: a file reaches the people who should have it, and the public link is stopped. */
function DataIdea() {
  const people = [
    { y: 50, label: "Your team", ok: true },
    { y: 120, label: "New partner", ok: true },
    { y: 190, label: "Public link", ok: false },
  ];
  const pathTo = (y: number) => `M78 122 C 150 122, 160 ${y}, 240 ${y}`;
  return (
    <>
      <g className={s.rise}>
        <path
          d="M30 92h36l12 12v50H30Z"
          fill="#141a36"
          stroke="rgb(255 255 255 / 0.2)"
        />
        <path d="M66 92v12h12" fill="none" stroke="rgb(255 255 255 / 0.2)" />
        {[30, 24, 30, 18].map((w, i) => (
          <rect
            key={i}
            x="38"
            y={114 + i * 9}
            width={w}
            height="4"
            rx="2"
            fill={LINE}
            opacity="0.6"
          />
        ))}
        <text className={s.small} x="24" y="172">
          Training report
        </text>
      </g>
      {people.map((p, i) => (
        <g key={p.label}>
          <path
            d={pathTo(p.y)}
            pathLength={100}
            fill="none"
            stroke={p.ok ? MINT : LAVENDER}
            strokeOpacity={p.ok ? 0.45 : 0.3}
            strokeWidth="1.4"
            strokeDasharray={p.ok ? undefined : "3 4"}
          />
          <path
            className={p.ok ? s.packet : s.blocked}
            style={delay(0.8 + i * 0.5)}
            d={pathTo(p.y)}
            pathLength={100}
            fill="none"
            stroke={p.ok ? MINT : "#f2b37f"}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <g className={s.pop} style={delay(0.3 + i * 0.2)}>
            <circle
              cx="258"
              cy={p.y}
              r="17"
              fill="#141a36"
              stroke={p.ok ? MINT : "rgb(255 255 255 / 0.2)"}
              strokeOpacity={p.ok ? 0.8 : 1}
            />
            <circle
              cx="258"
              cy={p.y - 4}
              r="4.5"
              fill={p.ok ? MINT : "#918ca8"}
            />
            <path
              d={`M249.5 ${p.y + 9}c1.5-4 4.5-6 8.5-6s7 2 8.5 6`}
              fill={p.ok ? MINT : "#918ca8"}
            />
            <text className={s.small} x="258" y={p.y + 30} textAnchor="middle">
              {p.label}
            </text>
          </g>
          {p.ok && (
            <circle
              className={s.pulse}
              style={delay(2 + i * 0.5)}
              cx="258"
              cy={p.y}
              r="17"
              fill="none"
              stroke={MINT}
            />
          )}
        </g>
      ))}
      <g className={s.pop} style={delay(1.6)}>
        <circle cx="178" cy="172" r="12" fill="#1d2448" stroke="#f2b37f" />
        <rect x="172.5" y="171" width="11" height="8" rx="1.5" fill="#f2b37f" />
        <path
          d="M175 171v-2.5a3 3 0 0 1 6 0v2.5"
          fill="none"
          stroke="#f2b37f"
          strokeWidth="1.5"
        />
      </g>
    </>
  );
}

/** Know your product: practise a task in a training space, then check that it worked. */
function ProductIdea() {
  return (
    <>
      <g className={s.rise}>
        <rect
          className={s.card}
          x="10"
          y="18"
          width="300"
          height="190"
          rx="10"
        />
        <path
          d="M10 28a10 10 0 0 1 10-10h280a10 10 0 0 1 10 10v12H10Z"
          fill="#1b2244"
        />
        {[22, 31, 40].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="29"
            r="2.5"
            fill="rgb(255 255 255 / 0.25)"
          />
        ))}
        <text className={s.small} x="54" y="32">
          Training space
        </text>
        <rect
          x="242"
          y="22"
          width="56"
          height="14"
          rx="7"
          fill="rgb(143 242 207 / 0.15)"
        />
        <text x="270" y="32" textAnchor="middle" fontSize="8" fill={MINT}>
          Practice
        </text>
        <rect x="10" y="40" width="64" height="168" fill="#141a35" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x="20"
            y={56 + i * 18}
            width={i === 1 ? 44 : 36}
            height="6"
            rx="3"
            fill={i === 1 ? LAVENDER : LINE}
            opacity={i === 1 ? 0.8 : 0.35}
          />
        ))}
        <text className={s.small} x="90" y="62">
          Learner
        </text>
        <rect
          x="90"
          y="70"
          width="130"
          height="22"
          rx="5"
          fill="#16141f"
          stroke="rgb(255 255 255 / 0.14)"
        />
        <text className={s.small} x="90" y="104">
          Course
        </text>
        <rect
          x="90"
          y="110"
          width="130"
          height="22"
          rx="5"
          fill="#16141f"
          stroke="rgb(255 255 255 / 0.14)"
        />
      </g>
      <text className={`${s.text} ${s.fade}`} style={delay(0.95)} x="98" y="85">
        Sam Lee
      </text>
      <text
        className={`${s.text} ${s.fade}`}
        style={delay(1.85)}
        x="98"
        y="125"
      >
        Data basics · due Friday
      </text>
      <g className={s.press}>
        <rect x="90" y="142" width="80" height="22" rx="5" fill={MINT} />
        <text
          x="130"
          y="156.5"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fill="#121731"
        >
          Assign course
        </text>
      </g>
      <g className={s.rise} style={delay(3.05)}>
        <rect
          x="160"
          y="174"
          width="138"
          height="26"
          rx="6"
          fill="rgb(143 242 207 / 0.12)"
          stroke={MINT}
          strokeOpacity="0.5"
        />
        <circle cx="174" cy="187" r="6.5" fill={MINT} />
        <path
          d="M171 187.5l2 2 4-4.5"
          fill="none"
          stroke="#121731"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <text className={s.small} x="186" y="190.5" style={{ fill: "#c9f9e5" }}>
          Assigned. Result checked.
        </text>
      </g>
      <g className={s.cursor}>
        <path
          d="M0 0v15l4.2-3.6 3 6.6 2.6-1.1-3-6.5H13Z"
          fill="#fff"
          stroke="#0d1020"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

/** Practice: the lesson's answers, lighting up right or wrong as the learner chooses. */
function Practice({
  lesson,
  answer,
}: {
  lesson: Lesson;
  answer: number | null;
}) {
  return (
    <>
      <text className={`${s.label} ${s.fade}`} x="20" y="22">
        YOUR TURN · 1 QUESTION
      </text>
      {lesson.choices.map((_, i) => {
        const chosen = answer === i;
        const right = i === lesson.correct;
        const tone = chosen ? (right ? MINT : "#f2b37f") : null;
        return (
          <g key={i} className={s.rise} style={delay(0.15 + i * 0.15)}>
            <rect
              x="20"
              y={36 + i * 50}
              width="280"
              height="38"
              rx="9"
              fill={
                tone
                  ? right
                    ? "rgb(143 242 207 / 0.12)"
                    : "rgb(242 179 127 / 0.12)"
                  : "#141a36"
              }
              stroke={tone ?? "rgb(255 255 255 / 0.12)"}
            />
            {answer === null && (
              <rect
                className={s.sweep}
                style={delay(0.9 + i * 1.2)}
                x="20"
                y={36 + i * 50}
                width="280"
                height="38"
                rx="9"
                fill="none"
                stroke={LAVENDER}
                strokeOpacity="0.8"
              />
            )}
            <circle
              cx="40"
              cy={55 + i * 50}
              r="7"
              fill={tone ?? "none"}
              stroke={tone ?? "#5f5b6e"}
            />
            {chosen && (
              <path
                className={s.draw}
                pathLength={100}
                d={
                  right
                    ? `M36.5 ${55 + i * 50}l2.5 2.5 4.5-5`
                    : `M37 ${52 + i * 50}l6 6m0-6-6 6`
                }
                fill="none"
                stroke="#0f1328"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
            <rect
              x="58"
              y={51 + i * 50}
              width={[190, 150, 170][i]}
              height="7"
              rx="3.5"
              fill={tone ?? LINE}
              opacity={tone ? 0.75 : 0.45}
            />
          </g>
        );
      })}
      <g className={s.fade} style={delay(0.8)}>
        <text className={s.small} x="160" y="200" textAnchor="middle">
          {answer === null
            ? "Choose an answer: every one has its own feedback"
            : answer === lesson.correct
              ? "Right, and here’s why"
              : "Not quite. Here’s what to check first"}
        </text>
      </g>
    </>
  );
}

/** A follow-up: the learner asks, the tutor thinks for a moment, then answers from the course. */
function FollowUp({
  followUp,
}: {
  followUp: (typeof FOLLOW_UPS)[number]["id"] | null;
}) {
  const question =
    FOLLOW_UPS.find((f) => f.id === followUp)?.label ?? "Why does this matter?";
  return (
    <>
      <g className={s.rise}>
        <rect x="112" y="18" width="190" height="34" rx="14" fill="#ffeee6" />
        <text
          x="290"
          y="39"
          textAnchor="end"
          fontSize="10.5"
          fontWeight="600"
          fill="#151b38"
        >
          {question}
        </text>
      </g>
      <g className={s.rise} style={delay(0.5)}>
        <circle
          cx="30"
          cy="92"
          r="14"
          fill="#141a36"
          stroke="rgb(242 179 127 / 0.6)"
        />
        <path
          d="M30 84c.8 4.6 3 6.8 7.6 7.6-4.6.8-6.8 3-7.6 7.6-.8-4.6-3-6.8-7.6-7.6 4.6-.8 6.8-3 7.6-7.6Z"
          fill="#f2b37f"
        />
        <rect
          className={s.card}
          x="52"
          y="70"
          width="250"
          height="96"
          rx="14"
        />
      </g>
      <g className={`${s.dots} ${s.typing}`} style={delay(0.7)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={70 + i * 11} cy="92" r="3" fill={LAVENDER} />
        ))}
      </g>
      {[210, 196, 220, 140].map((w, i) => (
        <rect
          key={i}
          className={s.type}
          style={delay(2.2 + i * 0.3)}
          x="68"
          y={86 + i * 16}
          width={w}
          height="6"
          rx="3"
          fill={LINE}
          opacity="0.7"
        />
      ))}
      <g className={s.pop} style={delay(3.5)}>
        <rect
          x="52"
          y="178"
          width="132"
          height="24"
          rx="12"
          fill="rgb(143 242 207 / 0.1)"
          stroke={MINT}
          strokeOpacity="0.5"
        />
        <path
          d="M64 186.5c2-1 4-1 5.5.3 1.5-1.3 3.5-1.3 5.5-.3v8c-2-1-4-1-5.5.3-1.5-1.3-3.5-1.3-5.5-.3Z"
          fill="none"
          stroke={MINT}
          strokeWidth="1.1"
        />
        <text x="82" y="193.5" fontSize="9" fill={MINT}>
          From your own course
        </text>
      </g>
    </>
  );
}
