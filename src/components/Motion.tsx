"use client";

import { useEffect } from "react";

/**
 * One client-side controller for all page motion:
 * - reveals [data-reveal] elements as they scroll into view
 * - counts up [data-count] numbers when visible
 * - flags the header once the page is scrolled
 * - drives the first-session timeline progress line
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal on scroll
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            revealIO.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));

    // Count-up numbers
    const countIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          countIO.unobserve(e.target);
          const el = e.target as HTMLElement;
          const target = parseFloat(el.dataset.count ?? "0");
          const decimals = (el.dataset.count ?? "").split(".")[1]?.length ?? 0;
          if (reduced || target === 0) continue;
          const start = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

    // Header shadow + timeline progress
    const timeline = document.querySelector<HTMLElement>("[data-timeline]");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (window.scrollY > 8) root.setAttribute("data-scrolled", "");
        else root.removeAttribute("data-scrolled");
        if (timeline) {
          const r = timeline.getBoundingClientRect();
          const vh = window.innerHeight;
          const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
          timeline.style.setProperty("--progress", String(p));
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealIO.disconnect();
      countIO.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
