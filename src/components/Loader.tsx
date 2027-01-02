import { site } from "@/content/site";

// Pure-CSS loading screen in the logo's own flat green, so the logo sits on it
// seamlessly and unaltered: the logo fades up, the tagline settles,
// a thin gold line fills, then the panel lifts like a curtain to reveal the hero.
// Skipped on repeat visits in a session and for reduced-motion users.
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-inner flex flex-col items-center">
        <div className="loader-mark size-64 sm:size-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt={`${site.name} logo`} width={320} height={320} className="size-full" />
        </div>

        <p className="loader-tag mt-4 px-6 text-center text-[11px] leading-relaxed font-medium uppercase tracking-[0.32em] text-sun">
          Reformer · Tower · Mat Pilates · Kandivali West
        </p>
      </div>

      <span className="loader-bar" />
    </div>
  );
}
