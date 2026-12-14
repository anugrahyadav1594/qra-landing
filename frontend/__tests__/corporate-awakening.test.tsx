import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CorporateAwakening } from "@/components/CorporateAwakening";
import { HOMEPAGE_PHASE, HOMEPAGE_SECTIONS } from "@/lib/homepage";

function setMotionPreference(reduced: boolean) {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: reduced }));
}

describe("corporate homepage architecture and awakening", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    setMotionPreference(false);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the campaign section order configurable and MTT-led", () => {
    expect(HOMEPAGE_PHASE).toBe("campaign");
    expect(HOMEPAGE_SECTIONS.campaign).toEqual([
      "corporateHero", "mttFeature", "about", "ecosystem", "contact",
    ]);
    expect(HOMEPAGE_SECTIONS.product).toEqual([
      "productHero", "productIntroduction", "technology", "mttFeature", "about", "contact",
    ]);
  });

  it("plays once per session and provides a visible skip action", async () => {
    render(<CorporateAwakening />);
    expect(await screen.findByRole("dialog", { name: "The Quantrelic Awakening" })).toBeInTheDocument();
    expect(window.sessionStorage.getItem("quantrelic:awakening-played")).toBe("1");
    fireEvent.click(screen.getByRole("button", { name: /skip intro/i }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 1200 });
  });

  it("does not play when reduced motion is requested or after it was seen", () => {
    setMotionPreference(true);
    const reduced = render(<CorporateAwakening />);
    expect(screen.queryByRole("dialog")).toBeNull();
    reduced.unmount();

    setMotionPreference(false);
    window.sessionStorage.setItem("quantrelic:awakening-played", "1");
    render(<CorporateAwakening />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
