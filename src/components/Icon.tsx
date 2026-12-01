const paths: Record<string, React.ReactNode> = {
  core: (
    <>
      <ellipse cx="12" cy="12" rx="5" ry="8" />
      <path d="M12 4v16M7.5 9h9M7.5 15h9" />
    </>
  ),
  posture: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M12 7v13M8 11h8M9 20h6" />
    </>
  ),
  flex: (
    <>
      <path d="M4 18c4 0 5-12 8-12s4 12 8 12" />
      <circle cx="12" cy="6" r="1.2" />
    </>
  ),
  back: (
    <>
      <path d="M12 3c-2 3 2 5 0 8s2 5 0 10" />
      <path d="M8 6h3M13 9h3M8 13h3M13 17h3" />
    </>
  ),
  tone: (
    <>
      <path d="M4 12h3M17 12h3M7 8v8M17 8v8M10 10v4M14 10v4M10 12h4" />
    </>
  ),
  mind: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 13.5c1 1.3 2.1 2 3.5 2s2.5-.7 3.5-2M9 9.5h.01M15 9.5h.01" />
    </>
  ),
};

export default function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}
