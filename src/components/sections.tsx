import Image from "next/image";
import type { CSSProperties } from "react";
import WhyPilatesCarousel from "@/components/WhyPilatesCarousel";
import TrialForm from "@/components/TrialForm";
import { Check, Section, SectionHeading } from "@/components/ui";
import {
  audienceNotes,
  audiences,
  faqs,
  finalCta,
  firstSession,
  hero,
  nav,
  policies,
  site,
  testimonials,
  usps,
} from "@/content/site";

/** Stagger delay helper for reveal / rise animations. */
const d = (i: number, step = 90): CSSProperties => ({ "--d": `${i * step}ms` }) as CSSProperties;

/** Splits "50 min" / "₹0" into prefix, number and suffix so the number can count up. */
function Stat({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      <span data-count={m[2]}>{m[2]}</span>
      {m[3]}
    </>
  );
}

function ArrowCircle({ className = "bg-sun text-ink" }: { className?: string }) {
  return (
    <span className={`grid size-10 place-items-center overflow-hidden rounded-full ${className}`}>
      <svg viewBox="0 0 16 16" className="arrow-cycle size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* ---------------------------------- Hero --------------------------------- */
export function Hero() {
  const [lead] = hero.title.split(" on us");
  const words = lead.split(" ");
  return (
    <section id="top" className="px-4 pb-16 pt-5 sm:px-8 sm:pb-22 sm:pt-8">
      <div className="mx-auto grid max-w-340 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy + CTAs + Stats */}
        <div className="text-center sm:text-left">
          <p className="rise mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-sun-deep" style={d(0)}>
            Kandivali West - A Boutique Pilates Studio
          </p>
          <h1
            aria-label={hero.title}
            className="font-display text-[42px] font-normal leading-[1.04] tracking-[-0.02em] sm:text-[62px] xl:text-[74px]"
          >
            {words.map((w, i) => (
              <span key={i} aria-hidden className="rise inline-block" style={d(i, 70)}>
                {w}&nbsp;
              </span>
            ))}
            <span aria-hidden className="rise relative inline-block whitespace-nowrap italic text-sun-deep" style={d(words.length, 70)}>
              on us
            </span>
          </h1>

          <p className="rise mx-auto mt-5 max-w-lg text-pretty text-[16px] leading-relaxed text-muted sm:mx-0 sm:mt-6 sm:text-lg" style={d(4)}>
            {hero.body}
          </p>

          <ul className="rise mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted sm:mt-6 sm:justify-start" style={d(5)}>
            {["No experience needed", "No payment", "We call you back within a day"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-5" /> {t}
              </li>
            ))}
          </ul>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(6)}>
            <a
              href="#book"
              className="btn-arrow flex items-center justify-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 font-medium text-paper transition hover:bg-ink-soft sm:w-fit"
            >
              <span>Claim your free class</span>
              <ArrowCircle className="bg-sun text-paper" />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-arrow flex items-center justify-center gap-3 rounded-full border border-ink/30 py-3 px-6 text-sm font-medium text-ink transition hover:border-ink sm:w-fit"
            >
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <dl className="rise mt-10 grid grid-cols-3 border-t border-line pt-6 text-center sm:text-left" style={d(7)}>
            {hero.stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? "sm:pr-6" : "border-l border-line sm:px-6"}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="whitespace-nowrap font-display text-[26px] font-medium tabular-nums sm:text-[30px]">
                  <Stat value={s.value} />
                </dd>
                <dd className="mt-0.5 text-[13px] leading-tight text-muted" aria-hidden>
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Hero photograph */}
        <div className="rise relative" style={d(3)}>
          <div className="zoom-img relative aspect-4/5 w-full overflow-hidden rounded-panel border border-line/70 bg-sand sm:aspect-5/4 lg:aspect-4/5">
            <Image
              src={hero.image}
              alt="A client doing a leg exercise on a Pilates reformer in a sunlit studio"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="hero-zoom object-cover object-[50%_60%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Marquee -------------------------------- */
const marqueeItems = [
  "Reformer Pilates",
  "Mat Pilates",
  "Core Strength",
  "Improved Posture",
  "More Flexibility",
  "Tower Pilates",
  "Small Batch, Full Attention",
  "For All Age Groups",
  "Kandivali West",
];

export function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-line bg-sun py-5" aria-hidden>
      <div className="marquee-track" style={{ "--speed": "60s" } as CSSProperties}>
        {[...marqueeItems, ...marqueeItems].map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl font-medium sm:text-3xl">
            {t}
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
  return <WhyPilatesCarousel />;
}

/* ------------------------------ Who can join ----------------------------- */
/** "14 to 19" → "14-19", "60 and up" → "60+" */
const formatAges = (ages: string) => ages.replace(" to ", "-").replace(" and up", "+");

export function WhoCanJoin() {
  return (
    <Section id="who-can-join">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            title="Start exactly where you are"
            body="No experience needed. We guide complete beginners every week - from students to senior citizens, at every level."
          />
          <ul className="border-t border-ink/15">
            {audienceNotes.map((n, i) => (
              <li key={n} data-reveal="left" style={d(i, 110)} className="flex items-center gap-4 border-b border-ink/15 py-5">
                <Check className="size-7" />
                <span className="font-display text-[19px] font-medium leading-snug tracking-tight text-ink sm:text-[21px]">
                  {n}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Age groups: one paper panel, hairline rows, big age ranges */}
        <div data-reveal="scale" className="self-start rounded-panel border border-line bg-paper p-2 sm:p-3">
          <div className="flex items-center justify-end px-4 pb-3 pt-3 sm:px-6 sm:pt-4">
            <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">All levels</span>
          </div>
          <ul>
            {audiences.map((a, i) => (
              <li
                key={a.label}
                data-reveal
                style={d(i + 1, 110)}
                className="group relative grid grid-cols-[5.5rem_1fr] items-center gap-5 rounded-card px-4 py-6 transition-colors duration-500 hover:bg-cream sm:grid-cols-[8.5rem_1fr] sm:gap-8 sm:px-6 sm:py-7"
              >
                {i > 0 && <span className="absolute inset-x-4 top-0 h-px bg-line sm:inset-x-6" aria-hidden />}
                <span className="whitespace-nowrap font-display text-[30px] font-medium leading-none tracking-tight tabular-nums transition-colors duration-500 group-hover:text-sun-deep sm:text-[40px]">
                  {formatAges(a.ages)}
                </span>
                <div>
                  <span
                    className="block h-0.5 w-6 rounded-full bg-sun transition-all duration-500 group-hover:w-12"
                    aria-hidden
                  />
                  <p className="mt-3 font-display text-[21px] font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-[22px]">
                    {a.label}
                  </p>
                  <p className="mt-1 leading-relaxed text-muted">{a.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ----------------------------- Why choose us ----------------------------- */
export function WhyUs() {
  return (
    <Section id="why-us" className="relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute -right-40 -top-40 size-130 rounded-full bg-sun/10 blur-3xl" aria-hidden />
      <div className="relative mb-10 grid gap-4 text-center sm:mb-14 sm:text-left lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2 data-reveal className="text-balance font-display text-[32px] font-medium leading-[1.05] tracking-tight sm:text-[46px]">
          Why you&apos;ll love training with us
        </h2>
        <p data-reveal style={d(1)} className="mx-auto max-w-md text-pretty text-[16px] leading-relaxed text-clay sm:mx-0 sm:text-[17px]">
          We keep our batches intentionally small, so every client gets our complete attention. Here’s what that means for you.
        </p>
      </div>
      <dl className="relative grid gap-px overflow-hidden rounded-card bg-ink-soft sm:grid-cols-2 lg:grid-cols-3">
        {usps.map((u, i) => (
          <div
            key={u.title}
            data-reveal
            style={d(i, 80)}
            className="group bg-ink p-7 transition-colors duration-500 hover:bg-[#244538] sm:p-8"
          >
            <span className="block h-0.5 w-8 rounded-full bg-sun transition-all duration-500 group-hover:w-16" aria-hidden />
            <dt className="mt-6 font-display text-[22px] font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1">
              {u.title}
            </dt>
            <dd className="mt-2 leading-relaxed text-clay">{u.body}</dd>
          </div>
        ))}
      </dl>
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
            title="What happens in your first class"
            body={firstSession.intro.map((p, i) => (
              <span key={p} className={i > 0 ? "mt-4 block" : "block"}>
                {p}
              </span>
            ))}
          />
          <div data-reveal="clip" className="parallax relative aspect-4/3 overflow-hidden rounded-panel bg-sand">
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
          <h3 data-reveal className="mb-6 text-balance text-center font-display text-[22px] font-medium leading-snug tracking-tight sm:text-left sm:text-[26px]">
            {firstSession.stepsTitle}
          </h3>
          <ol className="relative grid gap-4" data-timeline suppressHydrationWarning>
            {/* Progress line that fills as you scroll through the steps */}
            <span
              className="absolute bottom-10 left-[calc(1.5rem+21px)] top-10 w-0.5 bg-line sm:left-[calc(1.75rem+21px)]"
              aria-hidden
            >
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
                  <h4 className="mt-1.5 font-display text-[22px] font-medium tracking-tight">{s.title}</h4>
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

/* -------------------------------- Packages ------------------------------- */
type Package = {
  sessions: string;
  actualTotal?: string;
  actualPerClass?: string;
  offerTotal: string;
  validity: string;
  featured?: boolean;
};

const packages: Package[] = [
  { sessions: "Single Session", offerTotal: "₹1,999", validity: "Valid on Booking" },
  {
    sessions: "12 Sessions",
    actualTotal: "₹17,999",
    actualPerClass: "₹1,500/class",
    offerTotal: "₹12,999",
    validity: "Validity - 1.5 months",
  },
  {
    sessions: "24 Sessions",
    actualTotal: "₹27,999",
    actualPerClass: "₹1,167/class",
    offerTotal: "₹19,699",
    validity: "Validity - 3 months",
  },
  {
    sessions: "36 Sessions",
    actualTotal: "₹37,999",
    actualPerClass: "₹1,056/class",
    offerTotal: "₹28,999",
    validity: "Validity - 4 months",
    featured: true,
  },
];

export function Packages() {
  return (
    <Section id="packages">
      <SectionHeading
        title="First Session is Complimentary"
        body="With Launch Offer - valid till 14th Feb 2027"
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {packages.map((p, i) => (
          <article
            key={p.sessions}
            data-reveal
            style={d(i, 80)}
            className={`relative flex flex-col justify-between rounded-card border p-7 transition-all duration-300 hover:-translate-y-1 ${
              p.featured
                ? "border-ink bg-ink text-cream shadow-[0_22px_50px_-24px_rgba(19,49,38,0.45)]"
                : "border-line bg-paper text-ink hover:border-sun/70"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-medium tracking-tight">{p.sessions}</h3>
                {p.featured && (
                  <span className="absolute -top-3 right-6 whitespace-nowrap rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">
                    Highly Preferred
                  </span>
                )}
              </div>

              <div className={`mt-6 border-t pt-5 ${p.featured ? "border-cream/15" : "border-line"}`}>
                <p className="font-display text-4xl font-semibold tracking-tight">{p.offerTotal}</p>
                <p className={`mt-3 text-sm font-medium ${p.featured ? "text-sun" : "text-sun-deep"}`}>{p.validity}</p>
                {p.actualTotal && (
                  <p className={`mt-1.5 text-sm ${p.featured ? "text-clay" : "text-muted"}`}>
                    Actual {p.actualTotal} ({p.actualPerClass})
                  </p>
                )}
              </div>
            </div>

            <a
              href="#book"
              className={`mt-8 flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                p.featured
                  ? "bg-sun text-ink hover:bg-sun-soft"
                  : "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream"
              }`}
            >
              Start with a free trial
            </a>
          </article>
        ))}
      </div>

      {/* Policies */}
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div data-reveal className="rounded-card border border-line bg-paper p-7">
          <h3 className="font-display text-xl font-medium tracking-tight">{policies.classCancellation.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{policies.classCancellation.body}</p>
          <ul className="mt-5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5">
            {policies.classCancellation.allowance.map((a) => (
              <li key={a.plan} className="col-span-2 grid grid-cols-subgrid items-center border-b border-line pb-2.5 text-[15px]">
                <span>{a.plan}</span>
                <span className="text-left font-medium tabular-nums">{a.cancellations}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{policies.classCancellation.note}</p>
        </div>
        <div data-reveal style={d(1)} className="rounded-card border border-line bg-paper p-7">
          <h3 className="font-display text-xl font-medium tracking-tight">{policies.refunds.title}</h3>
          {policies.refunds.paragraphs.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-muted">{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ Testimonials ----------------------------- */
function Quote({ t, className = "" }: { t: (typeof testimonials)[number]; className?: string }) {
  return (
    <figure
      className={`group flex h-full flex-col justify-between rounded-card border border-line bg-cream/60 p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-sun/60 hover:bg-paper hover:shadow-[0_18px_40px_-20px_rgba(19,49,38,0.16)] ${className}`}
    >
      <div>
        <span
          className="inline-block origin-left font-display text-4xl leading-none text-sun transition-transform duration-300 group-hover:scale-110 group-hover:text-sun-deep"
          aria-hidden
        >
          &ldquo;
        </span>
        <blockquote className="mt-2 text-[16px] leading-relaxed text-ink-soft">
          {t.quote}
        </blockquote>
      </div>
      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line/70 pt-5">
        <Image
          src={t.image}
          alt={`Portrait of ${t.name}`}
          width={44}
          height={44}
          className="size-11 rounded-full object-cover ring-2 ring-transparent transition-all duration-300 group-hover:scale-105 group-hover:ring-sun/50"
        />
        <div className="text-left">
          <div className="text-sm font-semibold text-ink">{t.name}</div>
          <div className="text-xs text-muted">{t.detail}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-paper">
      <SectionHeading
        title="What our members say"
        body="Real stories from neighbours in Kandivali who started with a free trial."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <div key={t.name} data-reveal style={d(i % 3, 80)}>
            <Quote t={t} />
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------- FAQs --------------------------------- */
/** Renders **text** as bold. */
const withBold = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));

export function Faqs() {
  return (
    <Section id="faqs">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Questions people usually ask" body="Anything else? Just WhatsApp or call us." />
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
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-[19px] font-medium tracking-tight sm:text-[21px]">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand transition-all duration-500 group-open:rotate-135 group-open:bg-sun">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M8 2v12M2 8h12" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="-mt-1 space-y-3 pb-6 pr-10 leading-relaxed text-muted">
                {(Array.isArray(f.a) ? f.a : [f.a]).map((block, j) =>
                  Array.isArray(block) ? (
                    <ul key={j} className="list-disc space-y-1 pl-5">
                      {block.map((item) => (
                        <li key={item}>{withBold(item)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>{withBold(block)}</p>
                  ),
                )}
              </div>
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
function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group/link relative inline-block py-0.5 text-[15px] text-cream/70 transition-colors duration-300 hover:text-cream"
    >
      {children}
      <span
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-right scale-x-0 bg-sun transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover/link:origin-left group-hover/link:scale-x-100"
      />
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[11px] font-medium uppercase tracking-[0.28em] text-sun">{children}</h3>;
}

export function Footer() {
  const [brandFirst, ...brandRest] = site.name.split(" ");
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const columns = [
    { title: "Explore", links: nav.slice(0, 3).map((n) => ({ label: n.label, href: n.href })) },
    {
      title: "Plan your visit",
      links: [...nav.slice(3, 5).map((n) => ({ label: n.label, href: n.href })), { label: "Book a Free Trial", href: "#book" }],
    },
    {
      title: "Say hello",
      links: [
        { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, external: true },
        { label: "Instagram", href: site.instagram, external: true },
        { label: "Call Us", href: tel },
      ],
    },
  ];

  return (
    <footer
      id="location"
      className="relative scroll-mt-24 overflow-hidden bg-ink px-4 pb-28 pt-16 text-cream sm:px-8 sm:pb-10 sm:pt-24"
    >
      {/* Soft gold glow, echoing the loading screen */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-sun/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-340">
        {/* Visit: details + map */}
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div data-reveal className="text-center sm:text-left">
            <Eyebrow>Visit the studio</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[34px] font-medium leading-[1.05] tracking-tight sm:text-[46px]">
              Find us in Kandivali West
            </h2>

            <address className="mt-6 text-[16px] not-italic leading-relaxed text-clay">
              {site.address.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < site.address.length - 1 && ","}
                </span>
              ))}
            </address>

            <dl className="mt-9 border-b border-cream/10">
              {site.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-6 border-t border-cream/10 py-4">
                  <dt className="text-left text-[15px] text-cream/60">{h.days}</dt>
                  <dd className="text-right font-display text-[18px] font-medium tracking-tight sm:text-[20px]">
                    {/* Each slot stays on one line; on phones the slots stack instead of breaking mid-time */}
                    {h.time.split(", ").map((slot, i, all) => (
                      <span key={slot} className="block whitespace-nowrap sm:inline">
                        {slot}
                        {i < all.length - 1 && ", "}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-arrow inline-flex items-center gap-2.5 rounded-full bg-sun py-1 pl-5 pr-1 text-[15px] font-medium text-ink hover:bg-sun-soft"
              >
                Get directions
                <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-ink text-sun">
                  <svg viewBox="0 0 16 16" className="arrow-cycle size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <div className="flex flex-col items-center gap-1 sm:items-start">
                <FooterLink href={tel}>{site.phone}</FooterLink>
                <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
              </div>
            </div>
          </div>

          <div
            data-reveal="scale"
            style={d(1)}
            className="h-72 overflow-hidden rounded-card border border-cream/10 bg-ink-soft sm:h-96 lg:h-auto lg:min-h-112"
          >
            <iframe
              title={`Map to ${site.name}`}
              src={site.mapEmbed}
              className="size-full grayscale-[0.4] sepia-[0.2]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Brand + links */}
        <div
          data-reveal
          style={d(1)}
          className="mt-16 grid gap-12 border-t border-cream/10 pt-12 text-center sm:mt-20 sm:text-left lg:grid-cols-[1.3fr_2fr]"
        >
          <div className="flex flex-col items-center sm:items-start">
            <a href="#top" className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt={`${site.name} logo`}
                width={48}
                height={48}
                className="size-12 shrink-0 object-cover"
              />
              <span className="font-display text-[21px] font-semibold tracking-tight">
                {brandFirst} {brandRest.join(" ")}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-pretty text-[15px] leading-relaxed text-cream/60">
              Pilates on the Reformer, Tower and Mat, in small groups of up to 5, 50-minute guided sessions, and a
              complimentary first session with our launch offer. All ages welcome - from teens to seniors.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title} className="last:col-span-2 sm:last:col-span-1">
                <Eyebrow>{c.title}</Eyebrow>
                <ul className="mt-5 grid gap-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href} external={"external" in l && l.external}>
                        {l.label}
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-7 text-[13px] text-cream/50 sm:flex-row">
          <p>
            © 2026 {site.name}. All rights reserved. ·{" "}
            <a href="/privacy" className="underline-offset-2 transition-colors hover:text-cream hover:underline">
              Privacy policy
            </a>
          </p>
          <a href="#top" className="group/top inline-flex items-center gap-2 transition-colors hover:text-cream">
            Back to top
            <svg
              viewBox="0 0 16 16"
              className="size-3.5 transition-transform duration-300 group-hover/top:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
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
