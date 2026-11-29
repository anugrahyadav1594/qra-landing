/** Component-level tests for the tournament surfaces. */

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CollegeWall } from "@/components/tournament/CollegeWall";
import { Leaderboard } from "@/components/tournament/Leaderboard";
import { PrizePool } from "@/components/tournament/PrizePool";
import { EventDetails } from "@/components/tournament/EventDetails";
import { SponsorWall } from "@/components/tournament/SponsorWall";
import { TournamentFAQ } from "@/components/tournament/TournamentFAQ";
import { TournamentTimeline } from "@/components/tournament/TournamentTimeline";
import {
  DEFAULT_TOURNAMENT_CONFIG,
  type College,
  type Sponsor,
  type TournamentConfig,
} from "@/lib/tournament";

const config: TournamentConfig = { ...DEFAULT_TOURNAMENT_CONFIG };

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    })),
  );
  if (!("IntersectionObserver" in window)) {
    // @ts-expect-error minimal test double
    window.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe("PrizePool — withheld pool", () => {
  it("makes TBA the primary object of the section", () => {
    const { container } = render(<PrizePool config={config} />);
    const mark = container.querySelector('[data-prize="number"]');
    expect(mark).toBeTruthy();
    expect(mark?.textContent).toContain("TBA");
    // The one supporting line the brief allows.
    expect(screen.getByText("The stakes will be revealed soon.")).toBeInTheDocument();
    expect(screen.getByText("To be announced")).toBeInTheDocument();
  });

  it("keeps the three places and their hierarchy without any value", () => {
    const { container } = render(<PrizePool config={config} />);
    expect(screen.getByText("Champion")).toBeInTheDocument();
    expect(screen.getByText("First Runner-up")).toBeInTheDocument();
    expect(screen.getByText("Second Runner-up")).toBeInTheDocument();

    const slots = container.querySelectorAll("[data-podium-amount]");
    expect(slots).toHaveLength(3);
    slots.forEach((slot) => expect(slot.textContent).toContain("TBA"));
  });

  it("explains the withholding instead of estimating a reward", () => {
    render(<PrizePool config={config} />);
    expect(screen.getByText("Every figure is under seal.")).toBeInTheDocument();
    expect(
      screen.getByText(/no estimate, placeholder amount or implied reward/i),
    ).toBeInTheDocument();
    expect(screen.getByText("Withheld by the organisers")).toBeInTheDocument();
  });
});

describe("TournamentTimeline — competition structure", () => {
  it("states the two stages in order", () => {
    render(<TournamentTimeline config={config} />);
    expect(screen.getByText("Stage 01")).toBeInTheDocument();
    expect(screen.getByText("Stage 02")).toBeInTheDocument();
    expect(screen.getByText("College Qualifying Rounds")).toBeInTheDocument();
    expect(screen.getByText("The Grand Finale")).toBeInTheDocument();
  });

  it("runs Round 1 → shortlisting → Round 2 → college qualifiers", () => {
    const { container } = render(<TournamentTimeline config={config} />);
    const order = Array.from(
      container.querySelectorAll("[data-flow-round], [data-flow-gate]"),
    ).map(
      (node) =>
        node.getAttribute("data-flow-round") ?? node.getAttribute("data-flow-gate"),
    );
    expect(order).toEqual(["news_based", "shortlisting", "simulation_based", "qualifiers"]);

    expect(screen.getByText("News-Based Trading")).toBeInTheDocument();
    expect(screen.getByText("Simulation-Based Trading")).toBeInTheDocument();
    expect(
      screen.getByText("Only students shortlisted from Round 1 advance to Round 2."),
    ).toBeInTheDocument();
  });

  it("describes the Grand Finale as an external-venue title decider", () => {
    render(<TournamentTimeline config={config} />);
    expect(
      screen.getByText(/compete against one another for the ultimate MTT title/),
    ).toBeInTheDocument();
    expect(screen.getByText("An external venue, announced by the organisers")).toBeInTheDocument();
    expect(screen.getByText("College qualifiers from across Mumbai")).toBeInTheDocument();
    expect(screen.getAllByText("MTT Champion").length).toBeGreaterThanOrEqual(1);
  });

  it("invents no date, venue, quota or participant count", () => {
    const { container } = render(<TournamentTimeline config={config} />);
    const text = container.textContent ?? "";
    const year = String(new Date().getFullYear());
    expect(text).not.toContain(year);
    expect(text).not.toMatch(/\d+\s+(colleges|finalists|students|participants)/i);
    expect(text).not.toContain("₹");
  });
});

describe("CollegeWall", () => {
  it("renders a real empty state when no college is onboarded", () => {
    render(<CollegeWall colleges={[]} />);
    expect(screen.getByText(/College onboarding is in progress/i)).toBeInTheDocument();
  });

  it("lists onboarded colleges with their location", () => {
    const colleges: College[] = [
      {
        id: "c1",
        name: "Institute of Chemical Technology",
        location: "Mumbai",
        logo_url: null,
        description: null,
        is_active: true,
        accepts_registrations: true,
      },
    ];
    render(<CollegeWall colleges={colleges} />);
    expect(screen.getByText("Institute of Chemical Technology")).toBeInTheDocument();
    expect(screen.getByText("1 college onboarded")).toBeInTheDocument();
  });
});

describe("Leaderboard", () => {
  it("shows the pre-event state until results exist", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ enabled: false, updated_at: null, entries: [] }),
        json: async () => ({ enabled: false, updated_at: null, entries: [] }),
      }),
    );
    render(<Leaderboard />);
    await waitFor(() => expect(screen.getByText(/The arena is waiting/i)).toBeInTheDocument());
    expect(screen.getByText(/once the competition begins/i)).toBeInTheDocument();
  });

  it("renders real standings when the backend publishes them", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            enabled: true,
            updated_at: null,
            entries: [
              {
                id: "l1",
                rank: 1,
                display_name: "A. Sharma",
                college_name: "VJTI",
                score: 87.5,
                qualification_status: "qualified",
              },
            ],
          }),
        json: async () => ({
          enabled: true,
          updated_at: null,
          entries: [
            {
              id: "l1",
              rank: 1,
              display_name: "A. Sharma",
              college_name: "VJTI",
              score: 87.5,
              qualification_status: "qualified",
            },
          ],
        }),
      }),
    );
    render(<Leaderboard />);
    await waitFor(() => expect(screen.getByText("A. Sharma")).toBeInTheDocument());
    expect(screen.getByText("VJTI")).toBeInTheDocument();
  });
});

describe("TournamentFAQ", () => {
  it("answers the individual-participation question", async () => {
    render(<TournamentFAQ config={config} />);
    const question = screen.getByText("Do I register as a team or as an individual?");
    expect(question).toBeInTheDocument();
    await userEvent.click(question);
    expect(screen.getByText(/Individually\./)).toBeInTheDocument();
  });

  it("states that no fee has been announced", async () => {
    render(<TournamentFAQ config={config} />);
    const question = screen.getByText("Is there a registration fee?");
    await userEvent.click(question);
    expect(screen.getByText(/No registration fee has been announced/)).toBeInTheDocument();
  });

  it("does not claim a date or venue before they are confirmed", async () => {
    render(<TournamentFAQ config={config} />);
    const question = screen.getByText("When and where is the tournament?");
    await userEvent.click(question);
    expect(screen.getByText(/have not been announced yet/)).toBeInTheDocument();
  });
});

/* ── Phase 1 redesign: the redesigned sections keep the same facts ────── */

describe("PrizePool — nothing numeric survives", () => {
  it("prints no currency, no split and no breakdown", () => {
    const { container } = render(<PrizePool config={config} />);
    const text = container.textContent ?? "";
    expect(text).not.toContain("₹");
    expect(text).not.toMatch(/\b(60|40)\s*%/);
    for (const amount of ["1,00,000", "60,000", "40,000", "25,000", "15,000", "10,000", "1,000"]) {
      expect(text, amount).not.toContain(amount);
    }
    expect(container.querySelector("[data-prize-bar]")).toBeNull();
    expect(container.querySelector("[data-merit-marker]")).toBeNull();
  });

  it("ignores withdrawn figures still held in the configuration", () => {
    const { container } = render(
      <PrizePool
        config={{
          ...config,
          prize_pool_total: 100_000,
          cash_prize_pool: 60_000,
          goodies_and_merchandise: 40_000,
          champion_prize: 25_000,
          first_runner_up_prize: 15_000,
          second_runner_up_prize: 10_000,
          merit_prize_count: 10,
          merit_prize_amount: 1_000,
          merit_prize_total: 10_000,
        }}
      />,
    );
    const text = container.textContent ?? "";
    expect(text).not.toContain("₹");
    expect(text).not.toContain("1,00,000");
    expect(text).not.toContain("25,000");
    expect(container.querySelectorAll('[data-prize="number"]')).toHaveLength(1);
  });
});

describe("TournamentTimeline — progression rail", () => {
  it("numbers both rounds on the rail", () => {
    const { container } = render(<TournamentTimeline config={config} />);
    const indices = Array.from(
      container.querySelectorAll("[data-flow-round]"),
    ).map((node) => node.getAttribute("data-flow-round"));
    expect(indices).toEqual(["news_based", "simulation_based"]);
    expect(screen.getAllByText("Round 1").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Round 2").length).toBeGreaterThanOrEqual(1);
  });

  it("shows the full path from college participation to the title", () => {
    const { container } = render(<TournamentTimeline config={config} />);
    const text = container.textContent ?? "";
    for (const step of [
      "College participation",
      "Round 1 — News-Based Trading",
      "Shortlisting",
      "Round 2 — Simulation-Based Trading",
      "College qualifiers",
      "Grand Finale — External venue",
      "MTT Champion",
    ]) {
      expect(text, step).toContain(step);
    }
  });
});

describe("CollegeWall — campus network", () => {
  it("offers an institution enquiry action in the empty state", () => {
    render(<CollegeWall colleges={[]} />);
    expect(screen.getByRole("link", { name: /are you a college\? talk to us/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("never invents an institution name or a college count", () => {
    render(<CollegeWall colleges={[]} />);
    expect(screen.getByText("The arena is expanding")).toBeInTheDocument();
    expect(screen.queryByText(/colleges onboarded/i)).toBeNull();
  });

  it("lists real colleges with an onboarded marker", () => {
    const colleges: College[] = [
      { id: "a1", name: "VJTI", location: "Mumbai", logo_url: null, description: null, is_active: true, accepts_registrations: true },
      { id: "b2", name: "SPIT", location: "Mumbai", logo_url: null, description: null, is_active: true, accepts_registrations: true },
    ];
    render(<CollegeWall colleges={colleges} />);
    expect(screen.getByText("VJTI")).toBeInTheDocument();
    expect(screen.getByText("SPIT")).toBeInTheDocument();
    // One marker per tile, plus the network status label.
    expect(screen.getAllByText("Onboarded").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("2 colleges onboarded")).toBeInTheDocument();
  });
});

describe("EventDetails — briefing board", () => {
  it("states that the date is not set instead of running a fake countdown", () => {
    render(<EventDetails config={config} />);
    expect(screen.getByText(/The date is not set yet/)).toBeInTheDocument();
    expect(screen.getByText("Date not set")).toBeInTheDocument();
  });

  it("lists every briefing field and marks the unconfirmed ones", () => {
    render(<EventDetails config={config} />);
    for (const label of [
      "Event date",
      "Registrations open",
      "Registrations close",
      "Venue",
      "Eligibility",
      "Competition format",
      "College qualifying rounds",
      "Grand Finale",
    ]) {
      expect(screen.getAllByText(label).length).toBeGreaterThanOrEqual(1);
    }
    // Every field the organisers have not filled in is marked, none is guessed.
    const unannounced = [
      "event_starts_at",
      "registration_opens_at",
      "registration_closes_at",
      "venue",
      "eligibility",
      "competition_format",
      "qualifying_round_info",
      "final_round_info",
    ].filter((field) => !(config as unknown as Record<string, unknown>)[field]);
    expect(screen.getAllByText("To be announced")).toHaveLength(unannounced.length);
  });

  it("shows a real countdown only when a date exists", async () => {
    const future = new Date(Date.now() + 3 * 86_400_000).toISOString();
    render(<EventDetails config={{ ...config, event_starts_at: future }} />);
    expect(screen.getByText("Countdown to the arena")).toBeInTheDocument();
    expect(screen.getByText("Days")).toBeInTheDocument();
    expect(screen.getByText("Seconds")).toBeInTheDocument();
  });
});

describe("TournamentFAQ — editorial accordion", () => {
  it("groups questions into categories", () => {
    render(<TournamentFAQ config={config} />);
    for (const category of ["Registration", "Participation", "Colleges", "Competition", "Prizes", "Event information"]) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it("keeps every original question", () => {
    render(<TournamentFAQ config={config} />);
    for (const question of [
      "Who can participate?",
      "Do I register as a team or as an individual?",
      "Which colleges can I select?",
      "What if my college is not on the list yet?",
      "Is there a registration fee?",
      "How does the qualifying round work?",
      "What is the prize pool?",
      "Do I have to clear Round 1 to enter Round 2?",
      "What is the Grand Finale?",
      "When and where is the tournament?",
      "Does registering guarantee me a slot?",
    ]) {
      expect(screen.getByText(question)).toBeInTheDocument();
    }
  });

  it("answers the prize question with TBA and no figure", () => {
    render(<TournamentFAQ config={config} />);
    const trigger = screen.getByRole("button", { name: /what is the prize pool\?/i });
    const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
    expect(panel?.textContent).toContain("TBA");
    expect(panel?.textContent).toContain("The stakes will be revealed soon.");
    expect(panel?.textContent).not.toContain("₹");
  });

  it("states the two-round progression and the finale", () => {
    render(<TournamentFAQ config={config} />);
    const gate = screen.getByRole("button", {
      name: /do i have to clear round 1 to enter round 2\?/i,
    });
    const gatePanel = document.getElementById(gate.getAttribute("aria-controls") ?? "");
    expect(gatePanel?.textContent).toMatch(/news-based/i);
    expect(gatePanel?.textContent).toMatch(/simulation-based/i);

    const finale = screen.getByRole("button", { name: /what is the grand finale\?/i });
    const finalePanel = document.getElementById(finale.getAttribute("aria-controls") ?? "");
    expect(finalePanel?.textContent).toMatch(/external venue/i);
  });

  it("exposes expanded state and panel association for assistive tech", async () => {
    render(<TournamentFAQ config={config} />);
    const trigger = screen.getByRole("button", {
      name: /do i register as a team or as an individual\?/i,
    });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
    expect(panel).not.toBeNull();
    expect(panel).toHaveAttribute("data-open", "true");

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("data-open", "false");
  });

  it("opens a question by keyboard activation", async () => {
    render(<TournamentFAQ config={config} />);
    const trigger = screen.getByRole("button", { name: /what is the prize pool\?/i });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("supports a stacked layout for the dedicated FAQ route", () => {
    const { container } = render(<TournamentFAQ config={config} layout="stacked" />);
    expect(container.querySelector(".lg\\:grid-cols-12")).toBeNull();
  });
});

describe("SponsorWall — partner exhibition", () => {
  it("shows a designed empty state with a partnership enquiry", () => {
    render(<SponsorWall sponsors={[]} />);
    expect(screen.getByText("Partnerships are being finalised")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /partnership enquiries/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("never invents a partner name", () => {
    const { container } = render(<SponsorWall sponsors={[]} />);
    expect(container.textContent).not.toMatch(/presented by|official partner of|title sponsor:/i);
  });

  it("groups confirmed partners by their configured tier", () => {
    const sponsors: Sponsor[] = [
      { id: "s1", name: "Alpha Capital", logo_url: null, website_url: "https://example.com", category: "title_sponsor", display_order: 0, is_active: true },
      { id: "s2", name: "Beta Systems", logo_url: null, website_url: null, category: "associate_sponsor", display_order: 1, is_active: true },
    ];
    render(<SponsorWall sponsors={sponsors} />);
    // The name appears in the frame and again in the tile caption.
    expect(screen.getAllByText("Alpha Capital").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Beta Systems").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Title Sponsor")).toBeInTheDocument();
    expect(screen.getByText("Associate Sponsor")).toBeInTheDocument();
  });
});
