import Link from "next/link";
import type { ReactNode } from "react";
import { wordmark } from "@/content/site";
import { ArrowUpRight } from "./Icons";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1320px] px-5 md:px-10", className)}>{children}</div>;
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cx("py-20 md:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  title,
  description,
  action,
}: {
  title: ReactNode;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-10">
      <div>
        <h2 className="t-h2 max-w-[18ch]">{title}</h2>
        {description && <p className="t-lead mt-4 max-w-[46ch] text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: string;
  variant?: "accent" | "line";
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "accent", className, external }: ButtonProps) {
  const cls = cx(
    "inline-flex min-h-[54px] items-center justify-center px-7 py-3 text-center text-[17px] font-bold tracking-[-0.01em] transition-[transform,background-color,border-color] duration-200 active:scale-[0.97]",
    variant === "accent"
      ? "bg-accent text-on-accent hover:bg-accent-hover"
      : "border border-line text-text hover:border-text",
    className,
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, external }: { href: string; children: string; external?: boolean }) {
  const cls = "inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-[6px] hover:underline";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      <ArrowUpRight className="size-4" />
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx("whitespace-nowrap font-bold uppercase leading-none tracking-[-0.03em]", className)} style={{ fontFamily: "var(--font-logo)" }}>
      {wordmark[0]}
      <span className="text-accent-text">{wordmark[1]}</span>
    </span>
  );
}
