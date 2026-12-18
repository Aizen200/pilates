"use client";

import { useActionState } from "react";
import { registerTrial, type TrialFormState } from "@/app/actions";
import { site, timeSlots } from "@/content/site";
import { Check } from "@/components/ui";

const initial: TrialFormState = { status: "idle" };

const ageGroups = ["14-19", "20-45", "45-60", "60+"];

export default function TrialForm({
  source,
  title = "Claim your free class",
  dark = false,
}: {
  source: string;
  title?: string;
  dark?: boolean;
}) {
  const [state, action, pending] = useActionState(registerTrial, initial);
  const id = (f: string) => `${source}-${f}`;

  if (state.status === "success") {
    return (
      <div
        className={`rounded-card border p-8 text-center ${
          dark ? "border-ink-soft bg-ink-soft text-cream" : "border-line bg-paper"
        }`}
        role="status"
      >
        <Check className="mx-auto mb-4 size-14" />
        <h3 className="font-display text-2xl font-medium">You&apos;re booked in!</h3>
        <p className={`mt-2 ${dark ? "text-clay" : "text-muted"}`}>{state.message}</p>
      </div>
    );
  }

  const field = `w-full rounded-[11px] border px-4 py-3 text-[15px] outline-none transition focus:ring-2 focus:ring-sun-deep ${
    dark
      ? "border-ink-soft bg-ink-soft text-cream placeholder:text-stone focus:border-sun-deep"
      : "border-line bg-cream text-ink placeholder:text-stone focus:border-ink"
  }`;
  const label = `mb-1.5 block text-sm font-medium ${dark ? "text-clay" : "text-muted"}`;
  const err = "mt-1 text-sm text-rose";

  return (
    <form
      action={action}
      noValidate
      className={`rounded-card border p-6 sm:p-8 ${
        dark ? "border-ink-soft bg-ink-soft text-cream" : "border-line bg-paper shadow-[0_20px_60px_-30px_rgba(19,49,38,0.18)]"
      }`}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-medium">{title}</h3>
        <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">₹0</span>
      </div>

      <input type="hidden" name="source" value={source} />
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="grid gap-4">
        <div>
          <label htmlFor={id("name")} className={label}>Full name</label>
          <input id={id("name")} name="name" autoComplete="name" required placeholder="Your name" className={field}
            aria-invalid={!!state.errors?.name} />
          {state.errors?.name && <p className={err}>{state.errors.name}</p>}
        </div>

        <div>
          <label htmlFor={id("phone")} className={label}>Mobile number</label>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required
            placeholder="98765 43210" className={field} aria-invalid={!!state.errors?.phone} />
          {state.errors?.phone && <p className={err}>{state.errors.phone}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={id("age")} className={label}>Age group</label>
            <select id={id("age")} name="age" required defaultValue="" className={field}
              aria-invalid={!!state.errors?.age}>
              <option value="" disabled>Select</option>
              {ageGroups.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
            {state.errors?.age && <p className={err}>{state.errors.age}</p>}
          </div>
          <div>
            <label htmlFor={id("slot")} className={label}>Preferred time</label>
            <select id={id("slot")} name="slot" defaultValue="" className={field}>
              <option value="">Any time</option>
              {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={id("notes")} className={label}>
            Injuries or goals <span className="font-normal opacity-70">(optional)</span>
          </label>
          <textarea id={id("notes")} name="notes" rows={2} placeholder="e.g. lower back pain, post-natal, flexibility"
            className={`${field} resize-none`} />
        </div>
      </div>

      {state.status === "error" && state.message && !state.errors && (
        <p className="mt-4 text-sm text-rose" role="alert">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition hover:bg-sun-deep disabled:opacity-60"
      >
        {pending ? "Booking…" : "Book my free trial"}
        {!pending && <span aria-hidden>→</span>}
      </button>
      <p className={`mt-3 text-center text-xs leading-relaxed ${dark ? "text-stone" : "text-muted"}`}>
        By booking, you agree that we may use these details, including any health information you share, only to arrange
        and tailor your class, as described in our{" "}
        <a href="/privacy" className="underline underline-offset-2" target="_blank">
          privacy policy
        </a>
        .
      </p>
      <p className={`mt-2 text-center text-xs ${dark ? "text-stone" : "text-muted"}`}>
        Prefer chat?{" "}
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi! I'd like to book a free Pilates trial.")}`}
          className="underline underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Message us on WhatsApp
        </a>
      </p>
    </form>
  );
}
