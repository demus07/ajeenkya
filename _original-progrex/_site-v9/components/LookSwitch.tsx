"use client";

import { useSyncExternalStore } from "react";
import { defaultLook, looks, showLookPicker } from "@/content/site";
import { Moon, Sun } from "./Icons";
import { cx } from "./ui";

const EVENT = "lookchange";
const root = () => document.documentElement;
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

function set(key: "look" | "mode", value: string) {
  root().dataset[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function LookPicker({ labels }: { labels?: boolean }) {
  const look = useSyncExternalStore(subscribe, () => root().dataset.look, () => defaultLook.look);
  if (!showLookPicker) return null;
  return (
    <div role="group" aria-label="Colours" className="flex items-center">
      {looks.map((l) => (
        <button
          key={l.id}
          type="button"
          aria-pressed={l.id === look}
          aria-label={l.label}
          title={l.label}
          onClick={() => set("look", l.id)}
          className={cx("flex h-11 items-center gap-2", labels ? "px-3" : "w-8 justify-center")}
        >
          <span
            className={cx(
              "block size-4 rounded-full ring-offset-2 ring-offset-bg transition-shadow",
              l.id === look ? "ring-2 ring-text" : "ring-1 ring-line",
            )}
            style={{ background: l.swatch }}
          />
          {labels && <span className="text-[15px] font-semibold">{l.label}</span>}
        </button>
      ))}
    </div>
  );
}

export function ModeToggle() {
  const mode = useSyncExternalStore(subscribe, () => root().dataset.mode, () => defaultLook.mode);
  const next = mode === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      onClick={() => set("mode", next)}
      className="flex size-11 items-center justify-center"
    >
      {mode === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}
