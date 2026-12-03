import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-4 py-16 sm:px-8 sm:py-22 ${className}`}>
      <div className="mx-auto max-w-340">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  body,
  align = "left",
}: {
  /** Kept for readability at call sites; not rendered. */
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mx-auto mb-10 max-w-2xl text-center sm:mb-16 ${align === "center" ? "" : "sm:mx-0 sm:text-left"}`}
    >
      <h2
        data-reveal
        className="text-balance font-display text-[32px] font-medium leading-[1.05] tracking-tight sm:text-[46px]"
      >
        {title}
      </h2>
      {body && (
        <p data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
          {body}
        </p>
      )}
    </div>
  );
}

/** The one tick used site-wide: champagne gold circle, deep emerald tick. Size it with a size-* class. */
export function Check({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`shrink-0 ${className}`} fill="none" aria-hidden>
      <circle cx="14" cy="14" r="14" className="fill-sun" />
      <path
        d="m10.1 14.3 2.6 2.6 5.3-5.8"
        className="stroke-ink"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
