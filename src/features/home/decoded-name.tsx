"use client";

import { useEffect, useState } from "react";

type Phase = "broken" | "flag" | "fixed" | "done";

// One orchestrated moment on load: "NicolÃ¡s" (UTF-8 bytes misread as
// Windows-1252) gets flagged, decoded, and the highlighter lifts off.
// Reduced motion and no-JS skip straight to the result (see globals.css).
const steps: [Phase, number][] = [
  ["flag", 700],
  ["fixed", 1400],
  ["done", 2300],
];

// Once per visit: client-side navigations (language switch, back from a case
// study) remount the hero, and it should simply be there, already decoded.
// The flag is set when the sequence ends, not when it starts: React's strict
// mode runs every effect twice in development, and a flag set on the first
// run left the second one doing nothing (the name stayed broken).
let played = false;

export function DecodedName({ name }: { name: string }) {
  const [phase, setPhase] = useState<Phase>(() => (played ? "done" : "broken"));

  useEffect(() => {
    if (played) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      played = true;
      return;
    }
    const timers = steps.map(([next, delay]) =>
      window.setTimeout(() => {
        setPhase(next);
        if (next === "done") played = true;
      }, delay),
    );
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <>
      <span className="sr-only">{name}</span>
      <span className="decode" data-phase={phase} aria-hidden="true">
        Nicol
        <span className="glyph">
          <span className="decode-broken" />
          <span className="decode-fixed">á</span>
        </span>
        s<br />
        Amorosi
      </span>
      <noscript>
        <style>{".decode .decode-broken{display:none}.decode .decode-fixed{display:inline}"}</style>
      </noscript>
    </>
  );
}
