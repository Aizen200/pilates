import { site } from "@/content/site";

// Pure-CSS loading screen in the logo's deep velvet green: the gold Mior
// Pilates crest fades up, a soft light sweeps across it, the tagline settles,
// a thin gold line fills, then the panel lifts like a curtain to reveal the hero.
// Skipped on repeat visits in a session and for reduced-motion users.
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-inner flex flex-col items-center">
        <div className="loader-mark relative size-40 overflow-hidden rounded-[18px] sm:size-48">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt={`${site.name} logo`} width={192} height={192} className="size-full object-cover" />
          <span className="loader-sheen" />
        </div>

        <p className="loader-tag mt-8 px-6 text-center text-[11px] leading-relaxed font-medium uppercase tracking-[0.32em] text-sun">
          Reformer · Tower · Mat Pilates · Kandivali West
        </p>
      </div>

      <span className="loader-bar" />
    </div>
  );
}
