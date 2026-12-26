import Link from "next/link";
import type { ReactNode } from "react";
import { wordmark } from "@/content/site";
import { ArrowUpRight } from "./Icons";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

// 1128px content column at desktop, 16px gutters below that
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1160px] px-4", className)}>{children}</div>;
}

// Light paper surface with the faint 6-line column grid that runs behind every page
export function PageBody({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 bg-paper">
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto max-w-[1160px]">
        {[1, 0.6, 0.4, 0.4, 0.6, 1].map((o, i) => (
          <span
            key={i}
            className="absolute inset-y-0 w-px bg-line"
            style={{ left: `${i * 20}%`, opacity: o, marginLeft: i === 5 ? -1 : 0 }}
          />
        ))}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx("scroll-mt-24 py-20 md:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

// Hover effect used on every button and link: the label rolls up and a copy rolls in from below
export function RollText({ children }: { children: string }) {
  const line = "block transition-transform duration-500 ease-out-quint group-hover:-translate-y-[1.5em]";
  return (
    <span className="relative block overflow-hidden whitespace-nowrap leading-[1.2]">
      <span className={line}>{children}</span>
      <span aria-hidden className={cx(line, "absolute left-0 top-[1.5em]")}>
        {children}
      </span>
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: string;
  variant?: "light" | "dark";
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "light", className, external }: ButtonProps) {
  const cls = cx(
    "group inline-flex items-center justify-center rounded-[4px] px-5 py-3 text-[16px] font-medium tracking-[-0.01em] whitespace-nowrap transition-[transform,background-color] duration-200 active:scale-[0.96]",
    variant === "light" ? "bg-accent text-ink hover:bg-[#ea8a1a]" : "bg-ink text-white hover:bg-[#1f2942]",
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <RollText>{children}</RollText>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <RollText>{children}</RollText>
    </Link>
  );
}

// Text link with a trailing ↗ (hero "View programs", footer socials)
export function ArrowLink({
  href,
  children,
  className,
  iconClassName,
  external,
}: {
  href: string;
  children: string;
  className?: string;
  iconClassName?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <RollText>{children}</RollText>
      <ArrowUpRight
        className={cx(
          "shrink-0 transition-transform duration-500 ease-out-quint group-hover:rotate-45",
          iconClassName ?? "size-[18px]",
        )}
      />
    </>
  );
  const cls = cx("group inline-flex items-center gap-1 font-medium", className);
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

// "02 // THE PROCESS", the way he numbers his posters
export function Label({ n, children }: { n?: string; children: string }) {
  return (
    <p className="flex items-center gap-2 font-medium tracking-[0.02em] text-ink">
      {n && <span className="text-accent-ink">{n}</span>}
      {n && (
        <span aria-hidden className="text-muted/60">
          {"//"}
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx("font-display uppercase leading-none", className)}>
      {wordmark[0]}
      <span className="text-accent">{wordmark[1]}</span>
    </span>
  );
}

// Section label + title, with the short description pushed to the right on desktop
export function SectionHeader({
  n,
  label,
  title,
  description,
  className,
  titleAs: Title = "h3",
}: {
  n?: string;
  label: string;
  title: ReactNode;
  description?: string;
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cx("mb-8 flex flex-col gap-4", className)}>
      <Label n={n}>{label}</Label>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
        <Title className="t-h3 md:flex-1">{title}</Title>
        {description && (
          <p className="text-muted text-balance md:max-w-[371px] md:text-right">{description}</p>
        )}
      </div>
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("rounded-lg bg-white", className)}>{children}</div>;
}
