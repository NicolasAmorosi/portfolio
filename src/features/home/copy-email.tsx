"use client";

import { useEffect, useState } from "react";

// Looks like every other link on the page. Once copied, the same highlighter
// stroke confirms it. Both labels share one cell, so nothing moves.
export function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is still on screen to select by hand.
    }
  }

  return (
    <button type="button" onClick={copy} className="inline-grid justify-items-start">
      <span className={`link [grid-area:1/1] ${copied ? "invisible" : ""}`}>{label}</span>
      <span className={`link [grid-area:1/1] ${copied ? "" : "invisible"}`} data-on={copied || undefined}>
        {done}
      </span>
      <span role="status" className="sr-only">
        {copied ? done : ""}
      </span>
    </button>
  );
}
