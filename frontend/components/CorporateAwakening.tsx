"use client";

import { useCallback, useEffect, useState } from "react";

const SESSION_KEY = "quantrelic:awakening-played";
const DURATION_MS = 2550;

/** The Quantrelic Awakening — a light reveal layered over the rendered homepage. */
export function CorporateAwakening() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const dismiss = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => setVisible(false), 480);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let played = false;
    try {
      played = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // Storage restrictions should never prevent the site from rendering.
    }
    if (reduced || played) return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Play once for this mount when session storage is unavailable.
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(dismiss, DURATION_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div className={`awakening ${closing ? "awakening-leaving" : ""}`} role="dialog" aria-modal="true" aria-label="The Quantrelic Awakening">
      <div className="awakening-void" aria-hidden="true" />
      <div className="awakening-light awakening-light-one" aria-hidden="true" />
      <div className="awakening-light awakening-light-two" aria-hidden="true" />
      <div className="awakening-light awakening-light-three" aria-hidden="true" />
      <svg className="awakening-flow" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="awakening-blue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4C6FFF" stopOpacity="0" /><stop offset=".5" stopColor="#6FE3F0" stopOpacity=".8" /><stop offset="1" stopColor="#4C6FFF" stopOpacity="0" /></linearGradient></defs>
        <path d="M-120 630C205 680 280 205 610 260s374 390 695 286 282-307 390-355" stroke="url(#awakening-blue)" strokeWidth="2" fill="none" />
        <path d="M-140 515C180 568 325 308 562 337s392 287 682 203 327-211 448-238" stroke="url(#awakening-blue)" strokeOpacity=".45" fill="none" />
      </svg>
      <div className="awakening-core" aria-hidden="true"><span /><span /><span /></div>
      <div className="awakening-wordmark">
        <span className="awakening-symbol" aria-hidden="true">Q</span>
        <p className="awakening-name">Quantrelic <span>Analytics</span></p>
        <p className="awakening-caption">Independent thinking. Intentional engineering.</p>
      </div>
      <button type="button" className="awakening-skip" onClick={dismiss}>Skip intro <span aria-hidden="true">↗</span></button>
      <div className="awakening-progress" aria-hidden="true"><span /></div>
    </div>
  );
}
