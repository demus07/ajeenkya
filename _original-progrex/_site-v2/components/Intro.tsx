import { mazdoori } from "@/content/site";
import { Container } from "./ui";

const WEEKS = Array.from({ length: 16 }, (_, i) => i);

// Opening screen: the 16-week minimum fills up, then his line lands. Styles and timing in globals.css.
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <Container className="flex h-full flex-col justify-between py-8 md:py-12">
        <p className="flex items-baseline gap-3 font-display text-[32px] uppercase leading-none md:text-[44px]">
          Week
          <span className="intro-weeks text-accent">
            <span>
              {WEEKS.map((w) => (
                <i key={w}>{String(w + 1).padStart(2, "0")}</i>
              ))}
            </span>
          </span>
        </p>
        <div>
          <p className="t-display">
            <span className="block">{mazdoori.line}</span>
            <span className="intro-done text-accent">
              <span>{mazdoori.done}</span>
            </span>
          </p>
          <div className="mt-8 flex h-10 gap-1 md:mt-10 md:h-16 md:gap-2">
            {WEEKS.map((w) => (
              <span key={w} className="intro-bar" style={{ "--i": w } as React.CSSProperties} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
