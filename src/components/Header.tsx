"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

const [brandFirst, ...brandRest] = site.name.split(" ");

// Styles live here (not in globals.css) so the glass bar can never go missing.
const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const GLASS_TRANSITION = ["top", "bottom", "left", "right", "border-radius", "border-color", "background-color", "box-shadow"]
  .map((p) => `${p} 0.6s ${EASE}`)
  .join(", ");
const PILL_X = "max(12px, calc((100% - 1400px) / 2))";
const blur = { backdropFilter: "blur(18px) saturate(1.5)", WebkitBackdropFilter: "blur(18px) saturate(1.5)" };

function glassStyle(floating: boolean): React.CSSProperties {
  return {
    position: "absolute",
    pointerEvents: "none",
    transition: GLASS_TRANSITION,
    borderStyle: "solid",
    borderWidth: 1,
    ...blur,
    ...(floating
      ? {
          top: 8,
          bottom: 8,
          left: PILL_X,
          right: PILL_X,
          borderRadius: 999,
          borderColor: "rgba(255,255,255,0.7)",
          backgroundColor: "rgba(248,246,240,0.93)",
          boxShadow: "0 14px 40px -16px rgba(19,49,38,0.18), inset 0 1px 0 rgba(255,255,255,0.6)",
        }
      : {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          borderRadius: 0,
          borderColor: "transparent transparent #e0d9ca transparent",
          backgroundColor: "rgba(248,246,240,0.92)",
          boxShadow: "0 14px 40px -16px rgba(19,49,38,0)",
        }),
  };
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // Hysteresis: different enter/exit thresholds so the bar never flickers
    // between states when scrolling stops near the boundary.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled((prev) => (prev ? y > 8 : y > 40));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Track the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const floating = scrolled || open;

  return (
    <header className="sticky top-0 z-50 h-20">
      {/*
        Only this background layer animates (its insets, radius, shadow).
        The logo / links / button below never move or resize, so nothing jumps.
      */}
      <div style={glassStyle(floating)} aria-hidden />

      <div className="relative mx-auto flex h-full max-w-340 items-center justify-between gap-6 px-7 sm:px-10">
        {/* Logo */}
        <a href="#top" className="group flex min-w-0 flex-1 items-center gap-2.5" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt={`${site.name} logo`}
            width={48}
            height={48}
            className="size-10 shrink-0 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="truncate font-display text-[19px] font-semibold tracking-tight sm:text-[21px]">
            {brandFirst} <span className="hidden text-muted min-[420px]:inline">{brandRest.join(" ")}</span>
          </span>
        </a>

        {/* Links */}
        <nav className="hidden items-center gap-9 xl:flex" aria-label="Main">
          {nav.map((n) => {
            const isActive = active === n.href;
            return (
              <a
                key={n.href}
                href={n.href}
                aria-current={isActive ? "location" : undefined}
                className={`group/link relative whitespace-nowrap py-1.5 text-[15px] font-medium transition-colors duration-300 hover:text-ink ${
                  isActive ? "text-ink" : "text-ink/70"
                }`}
              >
                {n.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-sun-deep transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                    isActive
                      ? "origin-left scale-x-100"
                      : "origin-right scale-x-0 group-hover/link:origin-left group-hover/link:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Action */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <a
            href="#book"
            className="btn-arrow hidden items-center gap-2.5 rounded-full bg-ink py-1 pl-5 pr-1 text-[15px] font-medium text-cream hover:bg-ink-soft sm:inline-flex"
          >
            Book a free trial
            <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-sun text-ink">
              <svg viewBox="0 0 16 16" className="arrow-cycle size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sun xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu: its own glass panel under the bar */}
      <div
        id="mobile-nav"
        style={{
          left: PILL_X,
          right: PILL_X,
          borderRadius: 28,
          border: "1px solid rgba(255,255,255,0.7)",
          backgroundColor: "rgba(244,238,225,0.96)",
          boxShadow: "0 18px 40px -18px rgba(29,58,47,0.35)",
          transition: `grid-template-rows 0.5s ${EASE}, opacity 0.35s ${EASE}`,
          ...blur,
        }}
        className={`absolute top-[calc(100%+4px)] grid xl:hidden ${open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}
      >
        <nav className="overflow-hidden" aria-label="Mobile" inert={!open}>
          <div className="px-6 pb-5 pt-2">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-line/70 py-3.5 font-display text-lg ${active === n.href ? "text-ink" : "text-ink/75"}`}
              >
                {n.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-5 flex justify-center rounded-full bg-ink px-5 py-3 font-semibold text-sun"
            >
              Book a free trial
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
