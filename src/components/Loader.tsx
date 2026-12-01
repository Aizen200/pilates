import { site } from "@/content/site";

// Pure-CSS loading screen: 8 outlined dots fill in sequence, the studio name
// fades in, then the overlay fades away. Skipped on repeat visits in a session.
export default function Loader() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <div className="loader" aria-hidden="true">
      <div className="flex gap-3.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="loader-dot" style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <p className="loader-name font-display text-[28px] font-semibold tracking-tight">
        {first} <span className="text-muted">{rest.join(" ")}</span>
      </p>
    </div>
  );
}
