"use server";

import { z } from "zod";
import { emailReady, emailSales } from "@/lib/email";
import { INTERESTS, TEAM_SIZES } from "./options";

export type DemoState = { ok: boolean; error?: string; fields?: Record<string, string> };

const Request = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(120),
  email: z.email("Please use a valid email address.").max(200),
  company: z.string().trim().min(2, "Please tell us your organisation.").max(160),
  role: z.string().trim().max(120).optional(),
  size: z.enum(TEAM_SIZES, "Please choose how many people will learn."),
  interests: z.array(z.enum(INTERESTS)).max(INTERESTS.length),
  message: z.string().trim().max(2000).optional(),
});

/** A request for a demo: checked, then emailed to the sales inbox, or written to the log without email. */
export async function requestDemo(_: DemoState, form: FormData): Promise<DemoState> {
  const fields = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    company: String(form.get("company") ?? ""),
    role: String(form.get("role") ?? ""),
    size: String(form.get("size") ?? ""),
    message: String(form.get("message") ?? ""),
  };
  // A field people can't see, which only robots fill in. They get the same thank-you, and nothing is sent.
  if (form.get("website")) return { ok: true };

  const parsed = Request.safeParse({ ...fields, interests: form.getAll("interests").map(String) });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form.", fields };
  }
  const r = parsed.data;

  const text = [
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Organisation: ${r.company}`,
    `Role: ${r.role || "-"}`,
    `Learners: ${r.size}`,
    `Interested in: ${r.interests.join(", ") || "-"}`,
    "",
    r.message || "(no message)",
  ].join("\n");

  if (!emailReady()) {
    console.info(`Demo request (email isn't set up, so it's only in this log):\n${text}`);
    return { ok: true };
  }
  const sent = await emailSales({
    subject: `Demo request: ${r.company} (${r.name})`,
    text,
    replyTo: r.email,
  });
  return sent
    ? { ok: true }
    : { ok: false, error: "Something went wrong on our side. Please try again in a moment.", fields };
}
