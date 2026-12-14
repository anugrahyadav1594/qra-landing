"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ArenaCanvas } from "@/components/tournament/ArenaCanvas";
import { TOURNAMENT_POWERED_BY, TOURNAMENT_SHORT_NAME } from "@/lib/tournament";

const SESSION_KEY = "mtt:arena-intro-played";
const DURATION_MS = 2550;
const EXIT_MS = 460;

/** MTT-only arrival: orange light gathers into a ring and reveals the arena. */
export function ArenaLoader() {
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setClosing(true);
    window.setTimeout(() => setMounted(false), EXIT_MS);
  }, []);

  useEffect(() => {
    let alreadyPlayed = false;
    try { alreadyPlayed = window.sessionStorage.getItem(SESSION_KEY) === "1"; } catch { /* storage can be unavailable */ }
    if (alreadyPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* non-fatal */ }
      return;
    }
    try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* non-fatal */ }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = window.setTimeout(finish, DURATION_MS);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", onKey); };
  }, [mounted, finish]);

  if (!mounted) return null;
  return <div className={`mtt-arrival ${closing ? "mtt-arrival-out" : ""}`} role="dialog" aria-modal="true" aria-label="Mumbai Trading Tournament arrival">
    <div className="mtt-arrival-atmosphere" aria-hidden="true" />
    <div className="mtt-arrival-lines" aria-hidden="true"><span /><span /><span /></div>
    <div className="mtt-arrival-arena" aria-hidden="true"><ArenaCanvas mode="intro" durationMs={DURATION_MS} onComplete={finish} className="h-full w-full" /></div>
    <div className="mtt-arrival-brand">
      <span className="mtt-arrival-kicker">{TOURNAMENT_SHORT_NAME} <i /> An initiative by Quantrelic Analytics</span>
      <h1>Mumbai Trading<br /><span>Tournament</span></h1>
      <p>{TOURNAMENT_POWERED_BY}</p>
    </div>
    <button type="button" className="mtt-arrival-skip" onClick={finish}>Skip intro <span aria-hidden="true">↗</span></button>
  </div>;
}
