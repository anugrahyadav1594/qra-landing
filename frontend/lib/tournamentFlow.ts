/**
 * The confirmed competition structure.
 *
 * Two stages, and inside the college stage two consecutive rounds. This
 * module is the single place the structure is written down, so the flow
 * section, the FAQ, the registration success page, the rules page and the
 * event briefing can never drift apart.
 *
 * Scope discipline: only organiser-confirmed facts live here. No date, no
 * specific venue, no number of colleges, no number of finalists, no scoring
 * system, no round duration and no quota is stated anywhere in this file.
 */

export type FlowRound = {
  /** Stable key for tests and anchors. */
  key: "news_based" | "simulation_based";
  /** Round number as printed: "01", "02". */
  index: string;
  /** Short technical label, e.g. "Round 1". */
  label: string;
  /** The round's public name, e.g. "News-Based Trading". */
  name: string;
  /** One-line headline for the card. */
  headline: string;
  /** What happens in the round. */
  detail: string;
  /** The capabilities the round measures, as short statements. */
  tests: string[];
  /** What clearing the round earns the participant. */
  advance: { label: string; detail: string };
};

export type FlowStage = {
  key: "college" | "finale";
  index: string;
  eyebrow: string;
  name: string;
  /** Where the stage happens — never a named venue. */
  context: string;
  detail: string;
  rounds: FlowRound[];
};

/* ── Stage 01 · College Qualifying Rounds ─────────────────────────────── */

export const ROUND_NEWS: FlowRound = {
  key: "news_based",
  index: "01",
  label: "Round 1",
  name: "News-Based Trading",
  headline: "Read the market in the news.",
  detail:
    "Participants compete in a news-based trading challenge. Students evaluate market-related news and make trading decisions based on the information presented.",
  tests: [
    "Interpret market-moving news",
    "Understand how prices react to information",
    "Make informed trading decisions",
  ],
  advance: {
    label: "Shortlisting",
    detail: "Only students shortlisted from Round 1 advance to Round 2.",
  },
};

export const ROUND_SIMULATION: FlowRound = {
  key: "simulation_based",
  index: "02",
  label: "Round 2",
  name: "Simulation-Based Trading",
  headline: "Prove the decisions in a live simulation.",
  detail:
    "Students shortlisted from the first round participate in a simulation-based trading challenge. They compete inside a simulated trading environment.",
  tests: [
    "Trade a simulated market",
    "Have every decision measured",
    "Let performance decide who moves on",
  ],
  advance: {
    label: "College qualifiers",
    detail: "Students shortlisted from this round become eligible to attend the Grand Finale.",
  },
};

export const STAGE_COLLEGE: FlowStage = {
  key: "college",
  index: "01",
  eyebrow: "Stage 01",
  name: "College Qualifying Rounds",
  context: "At participating colleges",
  detail:
    "The college rounds take place at participating colleges. Each college runs two consecutive rounds — news-based trading first, simulation-based trading second — and only participants who clear the first round enter the second.",
  rounds: [ROUND_NEWS, ROUND_SIMULATION],
};

/* ── Stage 02 · Grand Finale ──────────────────────────────────────────── */

export const FINALE_NAME = "The Mumbai Trading Championship — Grand Finale";

export const FINALE_DETAIL =
  "Students who qualify through their respective college rounds advance to the Grand Finale. The best traders from across Mumbai compete against one another for the ultimate MTT title.";

export const FINALE_VENUE_LABEL = "External venue";

export const STAGE_FINALE: FlowStage = {
  key: "finale",
  index: "02",
  eyebrow: "Stage 02",
  name: FINALE_NAME,
  context: FINALE_VENUE_LABEL,
  detail: FINALE_DETAIL,
  rounds: [],
};

/** The title every college qualifier is competing for. */
export const CHAMPION_TITLE = "MTT Champion";

/* ── Confirmed copy reused by config-driven surfaces ──────────────────── */

/** Event-details row: "Qualifying rounds". */
export const QUALIFYING_ROUND_INFO =
  "Two consecutive rounds at the participating college: Round 1 is a news-based trading challenge, Round 2 is a simulation-based trading challenge. Only students shortlisted in Round 1 advance to Round 2.";

/** Event-details row: "Final round". */
export const FINAL_ROUND_INFO = `${FINALE_NAME} is held at an external venue, where college qualifiers from across Mumbai compete for the MTT title.`;

/** Event-details row: "Competition format". */
export const COMPETITION_FORMAT =
  "Two stages — college qualifying rounds (two rounds per college), then the Grand Finale.";

/**
 * The participant's path, in order. Rendered as compact chips above the
 * detailed stage blocks so the whole structure is legible at a glance.
 */
export const FLOW_CHAIN: { key: string; label: string; subtle?: boolean }[] = [
  { key: "college", label: "College participation" },
  { key: "round_1", label: "Round 1 — News-Based Trading" },
  { key: "shortlisting", label: "Shortlisting", subtle: true },
  { key: "round_2", label: "Round 2 — Simulation-Based Trading" },
  { key: "qualifiers", label: "College qualifiers", subtle: true },
  { key: "finale", label: "Grand Finale — External venue" },
  { key: "champion", label: "MTT Champion" },
];
