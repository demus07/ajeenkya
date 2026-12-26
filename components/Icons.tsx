// Stroke icons traced from the template. All inherit currentColor.

type P = { className?: string; strokeWidth?: number };

const stroke = (w = 2) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function Plus({ className, strokeWidth = 2 }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(strokeWidth)}>
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}

// Dark disc with a white plus: the marker in front of every section label
export function PlusBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-[15px] shrink-0 items-center justify-center rounded-full bg-ink text-white md:size-[17px] ${className ?? ""}`}
    >
      <Plus className="size-[13px] md:size-[15px]" strokeWidth={3} />
    </span>
  );
}

export function Check({ className, strokeWidth = 4 }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(strokeWidth)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function CheckCircle({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path
        transform="translate(2.002 1.996)"
        d="M19.799 8.004c.941 4.618-1.471 9.267-5.789 11.157-4.318 1.89-9.369.509-12.124-3.316C-.869 12.021-.579 6.792 2.581 3.295 5.742-.202 10.915-1.017 14.998 1.339"
      />
      <path transform="translate(9 4)" d="M0 7l3 3L13 0" />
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

export function Star({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="m5.825 21 1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625 7.2.625-5.45 4.725L18.175 21 12 17.275z" />
    </svg>
  );
}

// One stroke of the double quote mark
export function QuoteTick({ className }: P) {
  return (
    <svg viewBox="0 0 10.784 21.784" className={className} fill="currentColor" aria-hidden>
      <path d="M0 .216v21.568L10.784 11V0" />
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

export function HomeIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path transform="translate(9 12)" d="M6 9V1a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1v8" />
      <path
        transform="translate(3 2)"
        d="M0 8a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 18 8v9a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z"
      />
    </svg>
  );
}

export function MailIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path transform="translate(2 7)" d="M20 0 11.009 5.727a2 2 0 0 1-2.009 0L0 0" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
    </svg>
  );
}

export function ClipboardIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </svg>
  );
}

export function UsersIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke(2)}>
      <path d="M18 21a8 8 0 0 0-16 0" />
      <circle cx="10" cy="8" r="5" />
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
    </svg>
  );
}

// Phosphor "drop-half" used on the Popular badge
export function DropIcon({ className }: P) {
  return (
    <svg viewBox="0 0 256 256" className={className} fill="currentColor" aria-hidden>
      <path d="M183.89 153.34a57.6 57.6 0 0 1-46.56 46.55A8.75 8.75 0 0 1 136 200a8 8 0 0 1-1.32-15.89c16.57-2.79 30.63-16.85 33.44-33.45a8 8 0 0 1 15.78 2.68ZM216 144a88 88 0 0 1-176 0c0-27.92 11-56.47 32.66-84.85a8 8 0 0 1 11.93-.89l24.12 23.41 22-60.41a8 8 0 0 1 12.63-3.41C165.21 36 216 84.55 216 144Zm-16 0c0-46.09-35.79-85.92-58.21-106.33l-22.27 61.07a8 8 0 0 1-13.09 3L80.06 76.16C64.09 99.21 56 122 56 144a72 72 0 0 0 144 0Z" />
    </svg>
  );
}

// The brush stroke under "STORY." on his posters
export function Brush({ className }: P) {
  return (
    <svg viewBox="0 0 320 22" preserveAspectRatio="none" className={className} fill="currentColor" aria-hidden>
      <path d="M2 14C74 5 196 1 317 6c4 .2 4 2.4-.5 2.5C202 9 96 12 9 21c-6 .6-11-6-7-7Z" />
    </svg>
  );
}
