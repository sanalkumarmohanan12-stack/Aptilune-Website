"use client";

import { useState } from "react";
import { YOURS } from "@/lib/content";
import s from "./brand-switch.module.css";

type Brand = (typeof YOURS.brands)[number];

/** A sample academy that takes on the name and colours of whichever organisation is chosen. */
export function BrandSwitch() {
  const [brand, setBrand] = useState<Brand>(YOURS.brands[0]);
  const style = { "--b": brand.color, "--a": brand.accent } as React.CSSProperties;

  return (
    <div className={s.wrap}>
      <div role="group" aria-label={YOURS.prompt} className={s.choices}>
        <span>{YOURS.prompt}:</span>
        {YOURS.brands.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={b.id === brand.id}
            onClick={() => setBrand(b)}
            style={{ "--b": b.color } as React.CSSProperties}
          >
            <i aria-hidden="true" />
            {b.name}
          </button>
        ))}
      </div>

      <div className={s.academy} style={style} aria-live="polite">
        <div className={s.top}>
          <span className={s.mark}>{brand.short}</span>
          <strong>{brand.name}</strong>
          <span className={s.address}>learn.{brand.id}.example</span>
          <span className={s.avatar}>{brand.learner[0]}</span>
        </div>
        <div className={s.body}>
          <div className={s.welcome}>
            <small>Good morning, {brand.learner}</small>
            <h3>Pick up where you left off.</h3>
            <div className={s.course}>
              <div className={s.thumb} />
              <div>
                <small>Your course</small>
                <strong>{brand.course}</strong>
                <span className={s.bar}>
                  <i />
                </span>
                <small>Lesson 4 of 12</small>
              </div>
              <span className={s.go}>Continue</span>
            </div>
          </div>
          <div className={s.instructor}>
            <span className={s.face}>{brand.instructor[0]}</span>
            <small>Your instructor</small>
            <strong>{brand.instructor}</strong>
            <p>“Shall we start with a two-minute recap?”</p>
          </div>
        </div>
      </div>
    </div>
  );
}
