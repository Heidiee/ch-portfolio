// Server-safe (no "use client"): the layout inlines this into the initial HTML.

export const INTRO_SEEN_KEY = "intro-seen";

/**
 * Inline boot script: decides before first paint whether the loading intro plays by setting
 * <html data-intro="playing" | "done">. Plays once per browser session; skipped for reduced
 * motion or when storage is unavailable. See src/lib/intro.ts and src/components/IntroOverlay.tsx.
 */
export const INTRO_BOOT_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="done"}else{d.dataset.intro="playing"}}catch(e){d.dataset.intro="done"}})();`;
