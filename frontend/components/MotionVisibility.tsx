"use client";

import { useEffect } from "react";

/** Pause CSS ambient loops while the tab is not visible. */
export function MotionVisibility() {
  useEffect(() => {
    const sync = () => {
      if (document.hidden) document.documentElement.dataset.motionPaused = "true";
      else delete document.documentElement.dataset.motionPaused;
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return null;
}
