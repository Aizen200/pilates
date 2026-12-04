"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { benefits, whyPilates } from "@/content/site";

const benefitImages = [
  "https://framerusercontent.com/images/FYgJir1UjQdZFY08tj1tKTXqdk.jpg",
  "https://framerusercontent.com/images/JVzWYg70jasEz1rT1CjVxGWzk.jpg",
  "https://framerusercontent.com/images/rlg4Zhse3R9I9sJGOkdmGjw87c.jpg",
  "https://framerusercontent.com/images/z8zgCYJceHjHXK43Sk1QvcFdWlI.jpg",
];

export default function WhyPilatesCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let frame = 0;

    const tick = () => {
      const track = trackRef.current;
      if (!track || Math.abs(velocity) < 0.15) {
        velocity = 0;
        frame = 0;
        return;
      }

      track.scrollLeft += velocity;
      velocity *= 0.88;
      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;

      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      // Ignore slow/gentle scrolls; only move when the user scrolls briskly/fast,
      // with speed proportional to scroll velocity.
      if (Math.abs(deltaY) < 4) return;

      const boost = Math.min(2.5, Math.abs(deltaY) / 14);
      velocity += deltaY * 0.35 * boost;

      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scroll = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 372, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="why-pilates" className="bg-paper py-16 sm:py-22">
      <div className="mx-auto max-w-340 px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
          <div className="max-w-2xl text-center sm:text-left">
            <h2
              data-reveal
              className="text-balance font-display text-[32px] font-medium leading-[1.08] tracking-tight sm:text-[46px]"
            >
              {whyPilates.title}
            </h2>
            <p
              data-reveal
              style={{ "--d": "120ms" } as React.CSSProperties}
              className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]"
            >
              {whyPilates.body}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2.5 sm:justify-end">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous benefit"
              className="grid size-11 place-items-center rounded-full border border-line bg-cream text-ink transition hover:border-ink hover:bg-ink hover:text-cream"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M13 8H3M7 4 3 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next benefit"
              className="grid size-11 place-items-center rounded-full border border-line bg-cream text-ink transition hover:border-ink hover:bg-ink hover:text-cream"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {benefits.map((b, i) => (
          <article
            key={b.title}
            className="group w-80 shrink-0 overflow-hidden rounded-card border border-line bg-cream transition-colors hover:border-sun/70 sm:w-88"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden bg-sand">
              <Image
                src={benefitImages[i % benefitImages.length]}
                alt={b.title}
                fill
                sizes="352px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-[21px] font-medium tracking-tight text-ink sm:text-[22px]">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
