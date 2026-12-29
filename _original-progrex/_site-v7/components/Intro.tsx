import type { CSSProperties } from "react";
import { Container, Wordmark } from "./ui";

const WEEKS = Array.from({ length: 16 }, (_, i) => i);

// Opening screen: the 16-week minimum fills up, then his name lands. Styles and timing in globals.css.
export function Intro() {
  return (
    <div className="intro on-photo" aria-hidden>
      <Container className="flex h-full flex-col justify-between py-8 md:py-12">
        <p className="wide flex items-baseline gap-2 text-[22px] leading-none md:text-[30px]">
          Week
          <span className="intro-weeks">
            <span>
              {WEEKS.map((w) => (
                <i key={w}>{w + 1}</i>
              ))}
            </span>
          </span>
        </p>
        <div>
          <span className="intro-name">
            <Wordmark className="text-[min(10.6vw,148px)]" />
          </span>
          <div className="mt-8 flex h-10 gap-1 md:mt-12 md:h-16 md:gap-2">
            {WEEKS.map((w) => (
              <span key={w} className="intro-bar" style={{ "--i": w } as CSSProperties} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
