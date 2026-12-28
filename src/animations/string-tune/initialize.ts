"use client";

import StringTune, {
  StringLazy,
  StringMarquee,
  StringParallax,
  StringProgress,
} from "@fiddle-digital/string-tune";
import { stringTuneSettings } from "./config";

let started = false;

export function initializeStringTune(): StringTune | null {
  if (typeof window === "undefined") return null;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tune = StringTune.getInstance();

  if (!started) {
    tune.setupSettings({ ...stringTuneSettings });
    tune.use(StringProgress);
    tune.use(StringLazy);
    if (!reducedMotion) {
      tune.use(StringParallax);
      tune.use(StringMarquee);
    }
    tune.start(60);
    started = true;
  } else {
    tune.onResize(true);
  }

  return tune;
}

