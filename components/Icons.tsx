// Stroke icons traced from the template. All inherit currentColor.

type P = { className?: string; strokeWidth?: number };

const stroke = (w = 2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function Check({ className, strokeWidth = 4 }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(strokeWidth)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Cross({ className }: P) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden {...stroke(1.5)}>
      <path d="M2 2l6 6M8 2 2 8" />
    </svg>
  );
}

export function ArrowUpRight({ className, strokeWidth = 2 }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(strokeWidth)}>
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  );
}

export function Chevron({ className, dir = "right" }: P & { dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden {...stroke(2)}>
      <path d={dir === "left" ? "M22.5 12.5 15 20l7.5 7.5" : "M17.5 12.5 25 20l-7.5 7.5"} />
    </svg>
  );
}

export function Sun({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function Moon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

export function Play({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  );
}

export function Pause({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z" />
    </svg>
  );
}

export function Sound({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
    </svg>
  );
}

export function Mic({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

export function Camera({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path d="M5 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM15 11l6-4v10l-6-4z" />
    </svg>
  );
}
