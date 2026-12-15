import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArenaHero } from "@/components/tournament/ArenaHero";
import { CorporateHero } from "@/components/home/CorporateHero";
import { DEFAULT_TOURNAMENT_CONFIG } from "@/lib/tournament";

describe("corporate and tournament opening compositions", () => {
  it("keeps Quantrelic primary while providing a direct MTT route", () => {
    render(<CorporateHero />);
    expect(screen.getByRole("heading", { name: /Quantrelic Analytics/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Enter MTT/i })).toHaveAttribute("href", "/tournament");
    expect(screen.getByAltText(/championship stage/i)).toBeInTheDocument();
  });

  it("uses configured MTT content and links directly into registration", () => {
    render(<ArenaHero config={DEFAULT_TOURNAMENT_CONFIG} />);
    expect(screen.getByRole("heading", { name: /The market is your arena/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Enter the competition/i })).toHaveAttribute("href", "/tournament/register");
    expect(screen.getAllByText(DEFAULT_TOURNAMENT_CONFIG.participation_type).length).toBeGreaterThan(0);
  });
});
