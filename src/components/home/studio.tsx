"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FOLLOW_UPS, LESSONS, STAGES, type StageId } from "@/lib/home";
import { Icon } from "../icons";
import { Confetti } from "../motion/confetti";
import { LessonScene } from "./lesson-scene";
import { onTabKeys } from "./tabs";
import { useInView } from "./use-in-view";
import s from "./studio.module.css";

type FollowUp = (typeof FOLLOW_UPS)[number]["id"];

/**
 * The learning studio: a working sample lesson. Pick a lesson, explore the idea, answer a question
 * and hear why, then ask a follow-up. The learning canvas turns with each stage, and the device can
 * read the introduction aloud.
 */
export function Studio() {
  const [lessonId, setLessonId] = useState(LESSONS[0].id);
  const [stage, setStage] = useState<StageId>("learn");
  const [answer, setAnswer] = useState<number | null>(null);
  const [followUp, setFollowUp] = useState<FollowUp | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [canvasRef, canvasSeen] = useInView<HTMLElement>();

  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];
  const current = STAGES.find((st) => st.id === stage) ?? STAGES[0];
  const completed = answer === lesson.correct;
  const progress = completed
    ? 100
    : stage === "learn"
      ? 18
      : stage === "practice"
        ? 55
        : 75;
  const progressText = completed
    ? "Practice completed"
    : stage === "learn"
      ? "A new idea to explore"
      : stage === "practice"
        ? "Put your judgment to work"
        : "Follow the idea a little further";

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  // Speech stops when the visitor leaves the page or the tab.
  useEffect(() => {
    const onHide = () => document.hidden && stopSpeaking();
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const chooseLesson = (id: string) => {
    stopSpeaking();
    setLessonId(id);
    setStage("learn");
    setAnswer(null);
    setFollowUp(null);
  };

  const goTo = (next: StageId, focus = false) => {
    setStage(next);
    if (focus)
      tabRefs.current[STAGES.findIndex((st) => st.id === next)]?.focus();
  };

  const listen = () => {
    if (!("speechSynthesis" in window)) {
      setToast(
        "Narration isn’t available on this device. The introduction and key points are shown in the lesson.",
      );
      return;
    }
    if (speaking) return stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(lesson.narration);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      setToast(
        "Narration couldn’t start. You can read the introduction in the lesson.",
      );
    };
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className={s.studio}>
      {completed && <Confetti key={lessonId} />}
      <div className={s.top}>
        <div className={s.brand}>
          <Image
            src="/brand/aptilune-emblem.png"
            width={25}
            height={25}
            alt=""
          />
          Learning studio
        </div>
        <span className={s.meta}>Your space to explore</span>
        <span className={s.avatar}>You</span>
      </div>

      <div className={s.picker}>
        <label htmlFor="studio-lesson">Choose a lesson</label>
        <select
          id="studio-lesson"
          value={lessonId}
          onChange={(e) => chooseLesson(e.target.value)}
        >
          {LESSONS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      <div className={s.layout}>
        <aside className={s.sidebar}>
          <p className={s.sidebarLabel}>Choose your next chapter</p>
          <div className={s.courses} role="group" aria-label="Sample lessons">
            {LESSONS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={s.course}
                aria-pressed={l.id === lessonId}
                onClick={() => chooseLesson(l.id)}
              >
                <Icon name={l.icon} className="size-[18px] shrink-0" />
                <span>
                  {l.name}
                  <small>{l.hint}</small>
                </span>
              </button>
            ))}
          </div>
          <div className={s.progress}>
            <span>Your learning moment</span>
            <div className={s.track}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <span aria-live="polite">{progressText}</span>
          </div>
          <div className={s.foot}>
            <Icon name="book" className="size-4" />
            One small step forward.
          </div>
        </aside>

        <div className={s.main}>
          <div
            className={s.tabs}
            role="tablist"
            aria-label="Lesson stages"
            onKeyDown={onTabKeys}
          >
            {STAGES.map((st, i) => (
              <button
                key={st.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`stage-tab-${st.id}`}
                aria-selected={st.id === stage}
                aria-controls="stage-panel"
                tabIndex={st.id === stage ? 0 : -1}
                onClick={() => goTo(st.id)}
              >
                {st.tab}
              </button>
            ))}
          </div>

          <div className={s.body}>
            <div
              className={s.panel}
              id="stage-panel"
              role="tabpanel"
              aria-labelledby={`stage-tab-${stage}`}
            >
              {stage === "learn" && (
                <>
                  <p className={s.kicker}>{lesson.category}</p>
                  <h3>
                    {lesson.title[0]}
                    <br />
                    {lesson.title[1]}
                  </h3>
                  <p className={s.summary}>{lesson.summary}</p>
                  <ul className={s.points}>
                    {lesson.points.map((p) => (
                      <li key={p}>
                        <Icon name="check" className="size-4 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn ${s.button}`}
                    onClick={() => goTo("practice", true)}
                  >
                    Let me try
                  </button>
                </>
              )}

              {stage === "practice" && (
                <>
                  <p className={s.kicker}>Your turn</p>
                  <h3>What would you do?</h3>
                  <p className={s.summary}>{lesson.question}</p>
                  <div
                    className={s.answers}
                    role="group"
                    aria-label="Choose an answer"
                  >
                    {lesson.choices.map((c, i) => (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={answer === i}
                        onClick={() => setAnswer(i)}
                        className={`${s.answer} ${
                          answer === i
                            ? i === lesson.correct
                              ? s.correct
                              : s.incorrect
                            : ""
                        }`}
                      >
                        <span className={s.radio} aria-hidden="true" />
                        <span>{c}</span>
                      </button>
                    ))}
                  </div>
                  <div role="status" aria-live="polite">
                    {answer !== null && (
                      <p className={s.feedback}>{lesson.feedback[answer]}</p>
                    )}
                  </div>
                  {completed && (
                    <button
                      type="button"
                      className={`btn ${s.button}`}
                      onClick={() => goTo("reflect", true)}
                    >
                      Explore the reasoning
                    </button>
                  )}
                </>
              )}

              {stage === "reflect" && (
                <>
                  <p className={s.kicker}>Keep your curiosity going</p>
                  <h3>
                    There’s always
                    <br />
                    another good question.
                  </h3>
                  <p className={s.summary}>
                    Choose a prompt to explore this example from a different
                    angle.
                  </p>
                  <div className={s.chips}>
                    {FOLLOW_UPS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className={s.chip}
                        aria-pressed={followUp === f.id}
                        onClick={() => setFollowUp(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <div className={s.coach} aria-live="polite">
                    <Icon name="chat" className="size-[18px] shrink-0" />
                    <p>
                      {followUp
                        ? lesson.followUps[followUp]
                        : "Understanding grows when you ask. Pick a question above."}
                    </p>
                  </div>
                  <p className={s.disclosure}>
                    Answers in this sample lesson are prewritten.
                  </p>
                </>
              )}
            </div>

            <aside
              ref={canvasRef}
              className={`scene ${s.canvas} ${canvasSeen ? "" : "scene-idle"}`}
              aria-label="The learning canvas: an animated picture of the lesson"
            >
              <LessonScene
                lesson={lesson}
                stage={stage}
                answer={answer}
                followUp={followUp}
              />
              <div className={s.canvasTop}>
                <span className={s.canvasLabel}>The learning canvas</span>
                <span className={s.canvasMode}>{current.mode}</span>
              </div>
              <div className={s.canvasLine}>{current.line}</div>
              <div className={s.canvasBottom}>
                <div className={s.stages} aria-label="Learning journey">
                  {STAGES.map((st) => (
                    <span
                      key={st.id}
                      className={st.id === stage ? s.current : undefined}
                    >
                      {st.canvas}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className={s.listen}
                  onClick={listen}
                  aria-label={
                    speaking
                      ? "Stop the lesson introduction"
                      : "Listen to the lesson introduction"
                  }
                >
                  <Icon name="volume" className="size-4" />
                  <span>
                    {speaking
                      ? "Stop introduction"
                      : "Listen to the introduction"}
                  </span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {toast && (
        <div className={s.toast} role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
