"use client";

import { useEffect, useState } from "react";
import TrialForm from "@/components/TrialForm";

export default function TrialModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 25_000);

    const onOpen = () => setOpen(true);
    window.addEventListener("open-trial-modal", onOpen);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("open-trial-modal", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Claim your free trial class"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-line bg-paper text-ink transition hover:bg-sand"
        >
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
          </svg>
        </button>
        <TrialForm source="popup-25s" />
      </div>
    </div>
  );
}
