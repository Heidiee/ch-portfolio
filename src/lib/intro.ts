"use client";

import { useSyncExternalStore } from "react";
import { INTRO_SEEN_KEY as SEEN_KEY } from "./intro-boot";

/**
 * Intro (loading animation) state, shared by the overlay and entrance animations.
 * The source of truth is `<html data-intro="playing" | "done">`, set before first paint by
 * INTRO_BOOT_SCRIPT and flipped to "done" by the overlay when the reveal starts.
 */
export const INTRO_DONE_EVENT = "intro-done";

export function isIntroDone() {
  return typeof document === "undefined" || document.documentElement.dataset.intro !== "playing";
}

export function finishIntro() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* ignore */
  }
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(INTRO_DONE_EVENT, onChange);
  return () => window.removeEventListener(INTRO_DONE_EVENT, onChange);
}

/** True once the intro has finished (or was skipped). Content entrance animations wait for this. */
export function useIntroDone() {
  return useSyncExternalStore(subscribe, isIntroDone, () => false);
}
