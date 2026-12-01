import Image from "next/image";
import type { CSSProperties } from "react";
import TrialForm from "@/components/TrialForm";
import Icon from "@/components/Icon";
import { Check, Section, SectionHeading } from "@/components/ui";
import {
  audienceNotes,
  audiences,
  benefits,
  faqs,
  finalCta,
  firstSession,
  hero,
  nav,
  site,
  testimonials,
  usps,
} from "@/content/site";

/** Stagger delay helper for reveal / rise animations. */
const d = (i: number, step = 90): CSSProperties => ({ "--d": `${i * step}ms` }) as CSSProperties;

/** Splits "55 min" → { num: "55", rest: " min" } for count-up. */
function splitStat(v: string) {
  const m = v.match(/^([^\d]*)([\d.]+)(.*)$/);
  return m ? { pre: m[1], num: m[2], rest: m[3] } : null;
}

/* ---------------------------------- Hero --------------------------------- */
export function Hero() {
  const [lead] = hero.title.split(" on us");
  return (
    <section id="top" className="px-4 pb-16 pt-5 sm:px-8 sm:pb-22 sm:pt-8">
      <div className="mx-auto grid max-w-340 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        {/* Free trial + headline + photo */}
        <div className="text-center sm:text-left">
          <h1 className="font-display text-[42px] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[64px] xl:text-[76px]">
            {lead.split(" ").map((w, i) => (
              <span key={i} className="rise inline-block" style={d(i, 70)}>
                {w}&nbsp;
              </span>
            ))}
            <span className="rise relative inline-block whitespace-nowrap" style={d(5, 70)}>
              <span className="relative z-10 italic">on us</span>
              <span
                className="underline-grow absolute -inset-x-1 bottom-[0.06em] z-0 h-[0.3em] rounded-full bg-sun"
                aria-hidden
              />
            </span>
          </h1>

          <p className="rise mx-auto mt-5 max-w-lg text-pretty text-[16px] leading-relaxed text-muted sm:mx-0 sm:mt-6 sm:text-lg" style={d(4)}>
            {hero.body}
          </p>

          <ul className="rise mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted sm:mt-6 sm:justify-start" style={d(5)}>
            {["No experience needed", "No payment", "Call-back within 24h"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-6" /> {t}
              </li>
            ))}
          </ul>

          {/* Mobile-only CTAs (desktop has the form beside the headline) */}
          <div className="rise mt-7 grid gap-2.5 sm:hidden" style={d(6)}>
            <a
              href="#register"
              className="btn-arrow flex items-center justify-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 font-medium text-sun"
            >
              <span className="flex-1 pl-9 text-center">Claim your free class</span>
              <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-sun text-ink">
                <svg viewBox="0 0 16 16" className="arrow-cycle size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-arrow flex items-center justify-center gap-3 rounded-full border border-ink py-1.5 pl-6 pr-1.5 font-medium text-ink"
            >
              <span className="flex-1 pl-9 text-center">Ask on WhatsApp</span>
              <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-ink text-sun">
                <svg viewBox="0 0 16 16" className="arrow-cycle size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>

          <div className="rise relative mt-6 sm:mt-10" style={d(6)}>
            <div className="zoom-img relative aspect-6/5 w-full overflow-hidden rounded-panel bg-sand sm:aspect-16/10">
              <Image
                src={hero.image}
                alt="A client doing a leg exercise on a Pilates reformer in a sunlit studio"
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="hero-zoom object-cover object-[50%_65%]"
              />
              <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-linear-to-t from-ink/35 to-transparent sm:block" aria-hidden />
            </div>

            {/* Stats: a plain row under the photo on mobile, a glass card over it from sm up */}
            <dl className="mt-5 grid grid-cols-3 gap-2 text-center sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:gap-6 sm:rounded-[18px] sm:bg-cream/90 sm:p-4 sm:text-left sm:backdrop-blur-md">
                {hero.stats.map((s) => {
                  const p = splitStat(s.value);
                  return (
                    <div key={s.label} className="px-1 sm:px-2">
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="whitespace-nowrap font-display text-[28px] font-medium tabular-nums sm:text-2xl">
                        {p ? (
                          <>
                            {p.pre}
                            <span data-count={p.num} suppressHydrationWarning>{p.num}</span>
                            {p.rest}
                          </>
                        ) : (
                          s.value
                        )}
                      </dd>
                      <dd className="mt-0.5 text-[13px] leading-tight text-muted" aria-hidden>
                        {s.label}
                      </dd>
                    </div>
                  );
                })}
            </dl>

            {/* Rotating "free trial" badge */}
            <div className="absolute -right-3 -top-10 hidden size-28 sm:block lg:-right-8">
              <div className="float relative size-full drop-shadow-[0_14px_24px_rgba(42,27,20,0.18)]">
                <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden>
                  <defs>
                    <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                  </defs>
                  <circle cx="50" cy="50" r="49" className="fill-ink" />
                  <text className="fill-sun font-sans text-[10.5px] font-semibold uppercase" letterSpacing="2.6">
                    <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">Free trial • Free trial • Free trial •</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center font-display text-xl font-semibold text-cream">
                  ₹0
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Registration form */}
        <div id="register" className="rise lg:sticky lg:top-24" style={d(3)}>
          <TrialForm source="hero" />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Marquee -------------------------------- */
export function MarqueeBand() {
  const words = ["Reformer Pilates", "Mat Pilates", "Core strength", "Posture", "Flexibility", "Small groups", "All ages", "Kandivali West"];
  const row = [...words, ...words];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-sun py-5" aria-hidden>
      <div className="marquee-track" style={{ "--speed": "45s" } as CSSProperties}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl font-medium sm:text-3xl">
            {w}
            <svg viewBox="0 0 24 24" className="size-5 text-ink" fill="currentColor">
              <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Why Pilates ------------------------------ */
export function WhyPilates() {
  return (
    <Section id="why-pilates" className="bg-paper">
      <SectionHeading
        eyebrow="Why Pilates?"
        title="Small movements, big changes"
        body="Pilates trains the deep muscles that support everything else. Here's what our clients notice first."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => (
          <article
            key={b.title}
            data-reveal
            style={d(i % 3)}
            className="lift rounded-card border border-line bg-cream p-6 hover:border-stone sm:p-7"
          >
            <div className="flex items-center gap-4 sm:block">
              <div className="lift-icon grid size-11 shrink-0 place-items-center rounded-[14px] bg-sun-soft text-ink sm:size-12">
                <Icon name={b.icon} className="size-6" />
              </div>
              <h3 className="font-display text-[21px] font-medium sm:mt-8 sm:text-[22px]">{b.title}</h3>
            </div>
            <p className="mt-3 leading-relaxed text-muted sm:mt-2">{b.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ Who can join ----------------------------- */
export function WhoCanJoin() {
  return (
    <Section id="who-can-join">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Who can join?"
            title="Built for beginners. Open to every age."
            body="You don't need to be flexible, fit or experienced. You just need to show up — we'll take it from there."
          />
          <ul className="border-t border-ink/15">
            {audienceNotes.map((n, i) => (
              <li
                key={n}
                data-reveal="left"
                style={d(i, 110)}
                className="group flex items-center gap-4 border-b border-ink/15 py-5"
              >
                <Check className="size-7 transition-transform duration-500 group-hover:rotate-[360deg]" />
                <span className="font-display text-[19px] font-medium leading-snug tracking-tight text-ink sm:text-[21px]">
                  {n}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {audiences.map((a, i) => (
            <div
              key={a.label}
              data-reveal="scale"
              style={d(i, 110)}
              className={`lift flex flex-col justify-between gap-6 rounded-card p-6 sm:min-h-50 sm:p-7 ${
                i === 1 ? "bg-ink text-cream" : i === 2 ? "bg-sun" : "border border-line bg-paper"
              }`}
            >
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                  i === 1 ? "bg-sun text-ink" : i === 2 ? "bg-ink text-sun" : "bg-leaf-soft text-leaf"
                }`}
              >
                Ages {a.ages}
              </span>
              <div>
                <h3 className="font-display text-[28px] font-medium">{a.label}</h3>
                <p className={`mt-1.5 ${i === 1 ? "text-clay" : i === 2 ? "text-ink-soft" : "text-muted"}`}>{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ----------------------------- Why choose us ----------------------------- */
export function WhyUs() {
  return (
    <Section id="why-us" className="relative overflow-hidden bg-ink text-cream">
      {/* soft glow */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-sun/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mb-10 flex flex-col justify-between gap-4 text-center sm:mb-16 sm:gap-6 sm:text-left lg:flex-row lg:items-end">
        <div className="max-w-2xl" data-reveal>
          <h2 className="text-balance font-display text-[32px] font-medium leading-[1.05] tracking-tight sm:text-[46px]">
            Coached properly, every single class
          </h2>
        </div>
        <p className="mx-auto max-w-md text-pretty text-[16px] leading-relaxed text-clay sm:mx-0 sm:text-[17px]" data-reveal style={d(1)}>
          We keep classes small and coaching hands-on, because good form is what makes Pilates work.
        </p>
      </div>
      <div className="relative grid gap-px overflow-hidden rounded-card bg-ink-soft sm:grid-cols-2 lg:grid-cols-3">
        {usps.map((u, i) => (
          <div
            key={u.title}
            data-reveal
            style={d(i, 80)}
            className="group bg-ink p-7 transition-colors duration-500 hover:bg-[#33231a] sm:p-8"
          >
            <span className="block h-0.5 w-8 rounded-full bg-sun transition-all duration-500 group-hover:w-16" aria-hidden />
            <h3 className="mt-6 font-display text-[22px] font-medium transition-transform duration-500 group-hover:translate-x-1">
              {u.title}
            </h3>
            <p className="mt-2 leading-relaxed text-clay">{u.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- Your first session -------------------------- */
export function FirstSession() {
  return (
    <Section id="first-session">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            eyebrow="Your first session"
            title="What to expect when you walk in"
            body="55 minutes, start to finish. No experience assumed — your instructor guides every step."
          />
          <div data-reveal="clip" className="parallax relative aspect-4/3 overflow-hidden rounded-panel">
            <Image
              src={firstSession.image}
              alt="An instructor guiding a client through an exercise on the reformer"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <ol className="relative grid gap-4" data-timeline suppressHydrationWarning>
            {/* progress line */}
            <span className="absolute bottom-10 left-[calc(1.5rem+21px)] top-10 w-0.5 bg-line sm:left-[calc(1.75rem+21px)]" aria-hidden>
              <span className="timeline-line absolute inset-0 bg-ink" />
            </span>
            {firstSession.steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal="right"
                style={d(i, 120)}
                className="lift relative flex gap-5 rounded-card border border-line bg-paper p-6 sm:p-7"
              >
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display text-cream ring-4 ring-paper">
                  {i + 1}
                </span>
                <div>
                  <span className="text-[13px] font-medium uppercase tracking-wider text-leaf">{s.time}</span>
                  <h3 className="mt-1 font-display text-[22px] font-medium">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal className="mt-4 rounded-card bg-sun-soft p-6 sm:p-7">
            <h3 className="font-display text-lg font-medium">What to bring</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {firstSession.bring.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-[15px]">
                  <Check className="size-6" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Testimonials ----------------------------- */
function TestimonialCard({
  t,
  tone,
  stacked = false,
}: {
  t: (typeof testimonials)[number];
  tone: number;
  /** Full-width, centered card for the mobile stack. */
  stacked?: boolean;
}) {
  return (
    <figure
      className={`flex flex-col justify-between rounded-card ${
        stacked
          ? "p-6 text-center"
          : "mr-4 w-95 shrink-0 p-7 transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02]"
      } ${tone % 3 === 1 ? "bg-sun-soft" : tone % 3 === 2 ? "bg-ink text-cream" : "border border-line bg-cream"}`}
    >
      <div>
        <div className={`flex gap-0.5 text-sun-deep ${stacked ? "justify-center" : ""}`} aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} viewBox="0 0 20 20" className="size-4 fill-current">
              <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
            </svg>
          ))}
        </div>
        <blockquote className="mt-4 text-[17px] leading-relaxed">“{t.quote}”</blockquote>
      </div>
      <figcaption className={`mt-6 flex items-center gap-3 ${stacked ? "justify-center" : ""}`}>
        <Image src={t.image} alt={`Portrait of ${t.name}`} width={48} height={48} className="size-12 rounded-full object-cover" />
        <div className="text-left">
          <div className="font-semibold">{t.name}</div>
          <div className={`text-sm ${tone % 3 === 2 ? "text-clay" : "text-muted"}`}>{t.detail}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rowA = testimonials.slice(0, half);
  const rowB = testimonials.slice(half);
  return (
    <section id="testimonials" className="overflow-hidden bg-paper py-16 sm:py-22">
      <div className="mx-auto mb-12 flex max-w-340 flex-col justify-between gap-6 px-4 sm:mb-16 sm:px-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Client stories" title="Hear it from our members" />
        <div className="-mt-4 flex items-center justify-center gap-4 sm:mt-0 sm:justify-start lg:mb-16" data-reveal style={d(1)}>
          <span className="font-display text-5xl font-medium tabular-nums">
            <span data-count="4.9">4.9</span>
          </span>
          <div>
            <div className="flex text-sun-deep" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" className="size-5 fill-current" aria-hidden>
                  <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-muted">Google reviews</p>
          </div>
        </div>
      </div>

      {/* Mobile: a simple vertical stack (no cut-off cards at the screen edge) */}
      <div className="grid gap-3 px-4 sm:hidden">
        {testimonials.map((t, i) => (
          <div key={t.name} data-reveal style={d(i % 2)}>
            <TestimonialCard t={t} tone={i} stacked />
          </div>
        ))}
      </div>

      <div className="hidden gap-4 sm:grid" data-reveal>
        {[rowA, rowB].map((row, r) => (
          <div key={r} className="marquee overflow-hidden">
            <div
              className="marquee-track"
              data-reverse={r === 1 ? "" : undefined}
              style={{ "--speed": "60s" } as CSSProperties}
            >
              {[...row, ...row, ...row, ...row].map((t, i) => (
                <TestimonialCard key={i} t={t} tone={i + r} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- FAQs --------------------------------- */
export function Faqs() {
  return (
    <Section id="faqs">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions before you book"
            body="Can't find your answer? Call or WhatsApp us — we're happy to help."
          />
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-arrow mx-auto -mt-2 flex w-fit gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-cream sm:mx-0 sm:-mt-4"
          >
            Ask on WhatsApp <span className="arrow">→</span>
          </a>
        </div>
        <div className="grid gap-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              data-reveal
              style={d(i, 60)}
              className="group rounded-card border border-line bg-paper px-6 transition-colors hover:border-stone open:border-stone"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-medium">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand transition-all duration-500 group-open:rotate-[135deg] group-open:bg-sun">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M8 2v12M2 8h12" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="-mt-1 pb-6 pr-10 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------- Final CTA ------------------------------- */
export function FinalCta() {
  return (
    <section id="book" className="px-4 pb-16 sm:px-8 sm:pb-22">
      <div data-reveal="scale" className="mx-auto max-w-340 overflow-hidden rounded-panel bg-ink text-cream">
        <div className="grid lg:grid-cols-2">
          <div className="parallax relative flex min-h-72 flex-col justify-end overflow-hidden px-6 pb-8 pt-16 sm:min-h-80 sm:p-12">
            <Image src={finalCta.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-45" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-transparent" />
            <div className="relative text-center sm:text-left">
              <h2 className="text-balance font-display text-[36px] font-medium leading-none tracking-tight sm:text-[58px]">
                {finalCta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-pretty text-[16px] leading-relaxed text-clay sm:mx-0 sm:text-[17px]">{finalCta.body}</p>
            </div>
          </div>
          <div className="px-3 pb-3 sm:p-12">
            <TrialForm source="final-cta" title="Reserve your spot" dark />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Footer (incl. location) ------------------------ */
export function Footer() {
  const [brandFirst, ...brandRest] = site.name.split(" ");
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const columns = [
    { title: "Explore", links: nav.slice(0, 3).map((n) => ({ label: n.label, href: n.href })) },
    {
      title: "Plan your visit",
      links: [...nav.slice(3, 5).map((n) => ({ label: n.label, href: n.href })), { label: "Book a free trial", href: "#book" }],
    },
    {
      title: "Say hello",
      links: [
        { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, external: true },
        { label: "Instagram", href: site.instagram, external: true },
        { label: "Call us", href: tel },
      ],
    },
  ];

  return (
    <footer id="location" className="scroll-mt-24 bg-sun px-4 pb-28 pt-16 text-ink sm:px-8 sm:pb-10 sm:pt-22">
      <div className="mx-auto max-w-340">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-[72px]">
          {/* Hours + address */}
          <div data-reveal className="text-center sm:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink px-3.5 py-1 text-sm font-medium">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <circle cx="8" cy="8" r="6.25" />
                <path d="M8 4.75V8l2.25 1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Opening hours
            </span>

            <dl className="mt-6 border-b-[1.5px] border-ink">
              {site.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-6 border-t border-ink/80 py-5">
                  <dt className="font-display text-[22px] font-medium tracking-tight sm:text-[32px]">{h.days}</dt>
                  <dd className="text-right font-display text-[20px] font-medium tracking-tight sm:text-[32px]">{h.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-14">
              <address className="text-[16px] not-italic leading-relaxed">
                <span className="font-semibold">{site.name}</span>
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}
              </address>
              <div className="flex flex-col items-center gap-1.5 text-[16px] sm:items-start">
                <a href={tel} className="w-fit font-semibold underline-offset-4 hover:underline">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="w-fit underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          {/* Links + map card */}
          <div className="flex flex-col gap-12">
            <div data-reveal style={d(1)} className="grid grid-cols-2 gap-x-6 gap-y-10 text-center sm:grid-cols-3 sm:text-left">
              {columns.map((c) => (
                <div key={c.title} className="last:col-span-2 sm:last:col-span-1">
                  <h3 className="text-sm text-ink/60">{c.title}</h3>
                  <ul className="mt-4 grid gap-3">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          {...("external" in l && l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group relative inline-block text-[16px] font-medium"
                        >
                          {l.label}
                          <span
                            className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-ink transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100"
                            aria-hidden
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div data-reveal style={d(2)} className="rounded-[22px] bg-cream p-3 shadow-[0_20px_50px_-30px_rgba(42,27,20,0.45)]">
              <div className="flex flex-col items-center gap-4 px-4 pb-4 pt-3 text-center sm:flex-row sm:justify-between sm:text-left">
                <div>
                  <h3 className="font-display text-[22px] font-semibold tracking-tight">Find us in Kandivali</h3>
                  <p className="mt-0.5 text-sm text-muted">Open in Google Maps for turn-by-turn directions.</p>
                </div>
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-arrow inline-flex shrink-0 items-center gap-2.5 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-sm font-medium text-sun hover:bg-ink-soft"
                >
                  Directions
                  <span className="grid size-7 place-items-center overflow-hidden rounded-full bg-sun text-ink">
                    <svg viewBox="0 0 16 16" className="arrow-cycle size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
              <div className="h-56 overflow-hidden rounded-[14px] bg-sand sm:h-64">
                <iframe
                  title={`Map to ${site.name}`}
                  src={site.mapEmbed}
                  className="size-full grayscale-[0.35] sepia-[0.15]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-13 border-t-[1.5px] border-ink pt-8 text-center sm:mt-16 sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-[11px] font-semibold tracking-wide text-sun">
                {site.shortName.slice(0, 2)}
              </span>
              <span className="font-display text-[24px] font-semibold tracking-tight">
                {brandFirst} <span className="text-ink/65">{brandRest.join(" ")}</span>
              </span>
            </a>
            <p className="text-[15px]">Reformer &amp; Mat Pilates with real coaching in Kandivali West.</p>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-[15px] leading-relaxed text-ink/70 sm:mx-0">
            {site.name} runs small-group classes of up to six clients, 55-minute guided sessions and a free first class for
            every new member — teens to seniors welcome.
          </p>
          <div className="mt-10 flex flex-col-reverse justify-between gap-4 text-sm text-ink/70 sm:flex-row sm:items-center">
            <p>© {site.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------- Mobile sticky CTA bar ------------------------- */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur sm:hidden">
      <a href="#book" className="btn-arrow flex justify-center gap-2 rounded-full bg-sun py-3 font-semibold text-ink">
        Book your free trial <span className="arrow">→</span>
      </a>
    </div>
  );
}
