"use client";

import { useActionState } from "react";
import { Icon } from "@/components/icons";
import { type DemoState, requestDemo } from "./actions";
import { INTERESTS, TEAM_SIZES } from "./options";

/** The demo request: a few details, then a thank-you in the same card. */
export function DemoForm({ tourUrl }: { tourUrl: string }) {
  const [state, action, pending] = useActionState<DemoState, FormData>(requestDemo, { ok: false });

  if (state.ok) {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-meter text-[#121731] shadow-[0_0_0_10px_rgb(143_242_207/0.12)]">
          <Icon name="check" className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold">Thank you. We&apos;ll be in touch.</h2>
        <p className="mt-3 text-muted">
          Someone from our team will reply within one working day to find a time that suits you.
        </p>
        <a href={tourUrl} className="btn mt-8">
          Take the product tour while you wait
        </a>
      </div>
    );
  }

  const f = state.fields ?? {};
  return (
    <form action={action} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Label text="Your name">
          <input name="name" required autoComplete="name" defaultValue={f.name} className="field" />
        </Label>
        <Label text="Email">
          <input name="email" type="email" required autoComplete="email" defaultValue={f.email} className="field" />
        </Label>
        <Label text="School or organisation">
          <input name="company" required autoComplete="organization" defaultValue={f.company} className="field" />
        </Label>
        <Label text="Your role" optional>
          <input name="role" autoComplete="organization-title" defaultValue={f.role} className="field" />
        </Label>
      </div>
      <Label text="How many people will learn?">
        <select name="size" required defaultValue={f.size ?? ""} className="field">
          <option value="" disabled>
            Choose one
          </option>
          {TEAM_SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Label>
      <fieldset>
        <legend className="mb-2 font-semibold">What would you like to teach?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {INTERESTS.map((i) => (
            <label
              key={i}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 has-checked:border-brand has-checked:bg-brand-soft"
            >
              <input type="checkbox" name="interests" value={i} className="size-4 accent-brand" />
              <span className="text-sm font-semibold">{i}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Label text="Anything we should know?" optional>
        <textarea name="message" rows={3} defaultValue={f.message} className="field py-3" />
      </Label>
      {/* Robots fill in every field. People never see this one. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {state.error && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 font-semibold text-danger">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn w-full">
        {pending ? "Sending…" : "Book my demo"}
      </button>
      <p className="text-center text-sm text-muted">
        We&apos;ll only use your details to arrange the demo.
      </p>
    </form>
  );
}

function Label({ text, optional, children }: { text: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="font-semibold">
        {text} {optional && <span className="font-normal text-muted">(optional)</span>}
      </span>
      {children}
    </label>
  );
}
