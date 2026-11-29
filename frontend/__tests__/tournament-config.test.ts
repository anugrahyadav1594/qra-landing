/** Tournament configuration: the withheld prize pool, reconciliation of an
 * announced pool, formatting and the "nothing unconfirmed is invented" rule. */

import {
  DEFAULT_TOURNAMENT_CONFIG,
  PRIZE_TBA,
  PRIZE_TBA_LINE,
  countdownParts,
  formatINR,
  shortRegistrationId,
  validatePrizeConfig,
} from "@/lib/tournament";
import {
  COMPETITION_FORMAT,
  FINAL_ROUND_INFO,
  FLOW_CHAIN,
  QUALIFYING_ROUND_INFO,
} from "@/lib/tournamentFlow";

/** A pool the organisers could publish later — used only to exercise the
 * reconciliation guard, never rendered anywhere. */
const ANNOUNCED_POOL = {
  champion_prize: 25_000,
  first_runner_up_prize: 15_000,
  second_runner_up_prize: 10_000,
  merit_prize_count: 10,
  merit_prize_amount: 1_000,
  merit_prize_total: 10_000,
  cash_prize_pool: 60_000,
  goodies_and_merchandise: 40_000,
  prize_pool_total: 100_000,
};

describe("prize pool — withheld", () => {
  it("publishes no figure and no tier by default", () => {
    const config = DEFAULT_TOURNAMENT_CONFIG;
    expect(config.prize_pool_total).toBe(0);
    expect(config.cash_prize_pool).toBe(0);
    expect(config.goodies_and_merchandise).toBe(0);
    expect(config.champion_prize).toBe(0);
    expect(config.first_runner_up_prize).toBe(0);
    expect(config.second_runner_up_prize).toBe(0);
    expect(config.merit_prize_count).toBe(0);
    expect(config.merit_prize_amount).toBe(0);
    expect(config.merit_prize_total).toBe(0);
    expect(config.prize_tiers).toEqual([]);
  });

  it("exposes exactly one withheld token and one supporting line", () => {
    expect(PRIZE_TBA).toBe("TBA");
    expect(PRIZE_TBA_LINE).toBe("The stakes will be revealed soon.");
  });

  it("accepts a zeroed record — withheld is not a reconciliation error", () => {
    expect(validatePrizeConfig(DEFAULT_TOURNAMENT_CONFIG)).toEqual([]);
  });

  it("still reconciles a pool the organisers announce later", () => {
    expect(validatePrizeConfig(ANNOUNCED_POOL)).toEqual([]);
  });

  it("flags a cash pool that does not add up", () => {
    const errors = validatePrizeConfig({ ...ANNOUNCED_POOL, champion_prize: 30_000 });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/Cash prizes must sum/);
  });

  it("flags a merit block that does not add up", () => {
    const errors = validatePrizeConfig({ ...ANNOUNCED_POOL, merit_prize_total: 9_000 });
    expect(errors[0]).toMatch(/Merit prizes must reconcile/);
  });

  it("flags a total that does not equal cash + goodies", () => {
    const errors = validatePrizeConfig({ ...ANNOUNCED_POOL, prize_pool_total: 90_000 });
    expect(errors[0]).toMatch(/total prize pool/);
  });
});

describe("competition structure — confirmed", () => {
  it("describes two college rounds and the finale in the configuration", () => {
    expect(QUALIFYING_ROUND_INFO).toMatch(/news-based/i);
    expect(QUALIFYING_ROUND_INFO).toMatch(/simulation-based/i);
    expect(QUALIFYING_ROUND_INFO).toMatch(/only students shortlisted in round 1/i);
    expect(FINAL_ROUND_INFO).toMatch(/grand finale/i);
    expect(FINAL_ROUND_INFO).toMatch(/external venue/i);
    expect(COMPETITION_FORMAT).toMatch(/two stages/i);

    expect(DEFAULT_TOURNAMENT_CONFIG.competition_format).toBe(COMPETITION_FORMAT);
    expect(DEFAULT_TOURNAMENT_CONFIG.qualifying_round_info).toBe(QUALIFYING_ROUND_INFO);
    expect(DEFAULT_TOURNAMENT_CONFIG.final_round_info).toBe(FINAL_ROUND_INFO);
  });

  it("walks college participation → two rounds → finale → champion", () => {
    expect(FLOW_CHAIN.map((step) => step.key)).toEqual([
      "college",
      "round_1",
      "shortlisting",
      "round_2",
      "qualifiers",
      "finale",
      "champion",
    ]);
  });
});

describe("unconfirmed facts stay empty", () => {
  it("never invents dates, venue, eligibility or quotas", () => {
    expect(DEFAULT_TOURNAMENT_CONFIG.event_starts_at).toBeNull();
    expect(DEFAULT_TOURNAMENT_CONFIG.registration_opens_at).toBeNull();
    expect(DEFAULT_TOURNAMENT_CONFIG.registration_closes_at).toBeNull();
    expect(DEFAULT_TOURNAMENT_CONFIG.venue).toBeNull();
    expect(DEFAULT_TOURNAMENT_CONFIG.eligibility).toBeNull();
  });

  it("records the confirmed participation model", () => {
    expect(DEFAULT_TOURNAMENT_CONFIG.participation_type).toBe("Individual");
    expect(DEFAULT_TOURNAMENT_CONFIG.qualifying_format).toBe("College-level qualifying rounds");
    expect(DEFAULT_TOURNAMENT_CONFIG.location_context).toBe("Mumbai");
  });
});

describe("formatINR", () => {
  it("uses Indian digit grouping", () => {
    expect(formatINR(100_000)).toBe("₹1,00,000");
    expect(formatINR(1_000)).toBe("₹1,000");
    expect(formatINR(500)).toBe("₹500");
    expect(formatINR(0)).toBe("₹0");
    expect(formatINR(12_34_567)).toBe("₹12,34,567");
  });

  it("handles null safely", () => {
    expect(formatINR(null)).toBe("—");
  });
});

describe("registration ids", () => {
  it("compacts a UUID into a readable badge id", () => {
    const compacted = shortRegistrationId("01a1a1d4-1111-2222-3333-444455556666");
    expect(compacted).toMatch(/^[A-Z0-9]{3}-[A-Z0-9]{6}$/);
  });

  it("passes through an already-short id", () => {
    expect(shortRegistrationId("MTT-4KQ8ZP")).toBe("MTT-4KQ8ZP");
  });
});

describe("countdown", () => {
  it("is null when no date is configured", () => {
    expect(countdownParts(null)).toBeNull();
  });

  it("counts down to a configured future date", () => {
    const future = new Date(Date.now() + 2 * 86_400_000 + 3_600_000).toISOString();
    const parts = countdownParts(future);
    expect(parts).not.toBeNull();
    expect(parts?.days).toBe(2);
    expect(parts?.elapsed).toBe(false);
  });

  it("marks an elapsed date instead of counting into negatives", () => {
    const past = new Date(Date.now() - 86_400_000).toISOString();
    const parts = countdownParts(past);
    expect(parts?.elapsed).toBe(true);
    expect(parts?.days).toBe(0);
  });
});
