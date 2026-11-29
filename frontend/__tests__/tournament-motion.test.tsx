/**
 * Motion wiring for the prize arena and the command bar.
 *
 * These tests run the real GSAP code paths in jsdom (no mocks of GSAP
 * itself) to prove two things: the timelines are created without throwing,
 * and `prefers-reduced-motion` bypasses them so content is never left in a
 * pre-animation state.
 */

import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PrizePool } from "@/components/tournament/PrizePool";
import { DEFAULT_TOURNAMENT_CONFIG } from "@/lib/tournament";

function stubMatchMedia(reducedMotion: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => {
      let matches = false;
      if (query.includes("prefers-reduced-motion: reduce")) matches = reducedMotion;
      else if (query.includes("prefers-reduced-motion: no-preference")) matches = !reducedMotion;
      else if (query.includes("min-width: 768px")) matches = true;
      return {
        matches,
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        onchange: null,
        dispatchEvent: () => false,
      };
    }),
  );
}

beforeEach(() => {
  if (!("IntersectionObserver" in window)) {
    // @ts-expect-error minimal test double
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  if (!("ResizeObserver" in window)) {
    // @ts-expect-error minimal test double
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Prize pool motion", () => {
  it("builds the entrance timelines when motion is allowed", async () => {
    stubMatchMedia(false);
    const { container, unmount } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const champion = container.querySelector<HTMLElement>('[data-podium-card="1"]');

    await waitFor(() => {
      expect(champion?.style.opacity).not.toBe("");
    });

    // The disclosure states are targeted individually by the staggered
    // timeline (GSAP writes a transform; their opacity is static styling).
    await waitFor(() => {
      const state = container.querySelector<HTMLElement>("[data-disclosure-state]");
      expect(state?.style.transform).not.toBe("");
    });

    expect(() => unmount()).not.toThrow();
  });

  it("leaves the withheld mark in its final state under reduced motion", async () => {
    stubMatchMedia(true);
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const champion = container.querySelector<HTMLElement>('[data-podium-card="1"]');

    await waitFor(() => expect(champion).toBeTruthy());
    // No GSAP "from" state was applied — nothing is hidden waiting for motion.
    expect(champion?.style.opacity).toBe("");
    const state = container.querySelector<HTMLElement>("[data-disclosure-state]");
    expect(state?.style.transform).toBe("");
    // The withheld mark is rendered server-side and stays unchanged.
    expect(container.textContent).toContain("TBA");
  });

  it("renders TBA content even before any animation runs", () => {
    stubMatchMedia(false);
    const { container } = render(<PrizePool config={DEFAULT_TOURNAMENT_CONFIG} />);
    const text = container.textContent ?? "";
    expect(text).toContain("TBA");
    expect(text).toContain("The stakes will be revealed soon.");
    expect(text).not.toContain("₹");
  });
});
