import { Reveal } from "@/components/Reveal";
import {
  CandleTicker,
  ChampionEmblem,
  LaurelCrest,
  NetworkLattice,
  PodiumSilhouette,
} from "@/components/tournament/motifs";
import { CoordNote, SectionIntro, Surface, TechLabel } from "@/components/tournament/primitives";
import type { TournamentConfig } from "@/lib/tournament";
import {
  CHAMPION_TITLE,
  FINALE_DETAIL,
  FLOW_CHAIN,
  ROUND_NEWS,
  ROUND_SIMULATION,
  STAGE_COLLEGE,
  STAGE_FINALE,
  type FlowRound,
} from "@/lib/tournamentFlow";

/**
 * SECTION 01 — TOURNAMENT FLOW.
 *
 * The confirmed structure, stated once and rendered as one continuous path:
 * two college rounds with an explicit shortlisting gate between them, then the
 * Grand Finale, then the title. The first round is cold and analytical, the
 * second is warm and performance-driven, and the finale is the largest object
 * on the page — the hierarchy is carried by size, light and the rail itself,
 * not by extra decoration.
 *
 * Every fact comes from `lib/tournamentFlow.ts`. Nothing here invents a date,
 * a venue, a quota, a scoring system or a number of participants.
 */
export function TournamentTimeline({ config }: { config: TournamentConfig }) {
  return (
    <section
      id="competition"
      className="mtt-section mtt-grid scroll-mt-20 overflow-hidden bg-arena-900"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 opacity-60"
        style={{
          background: "radial-gradient(circle, rgba(255,121,47,0.08), transparent 68%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        {/* ── Section identity ─────────────────────────────────────────── */}
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <SectionIntro
                index="01"
                eyebrow="How the tournament works"
                title={
                  <>
                    Two stages.
                    <br />
                    One champion.
                  </>
                }
                description="Every participant starts at their own college. Two consecutive rounds decide who qualifies, and the qualifiers from every participating college meet at the Grand Finale to compete for the MTT title."
              />
            </div>

            <div className="lg:col-span-4 lg:pt-2">
              <div className="border-t border-white/10 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <TechLabel>The structure</TechLabel>
                  <CoordNote>01 — 02</CoordNote>
                </div>

                <ol className="mt-5 space-y-3">
                  {[
                    { index: "01", title: "College qualifying rounds", detail: "Two consecutive rounds" },
                    { index: "02", title: "Grand Finale", detail: STAGE_FINALE.context },
                  ].map((stage) => (
                    <li key={stage.index} className="flex items-start gap-3">
                      <span className="mtt-figure pt-0.5 font-mono text-[11px] tracking-[0.12em] text-flare-500/70">
                        {stage.index}
                      </span>
                      <div>
                        <p className="text-sm text-bone">{stage.title}</p>
                        <p className="mt-0.5 text-xs text-muted">{stage.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                  <span className="h-1.5 w-1.5 rotate-45 bg-flare-500" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-flare-300">
                    {CHAMPION_TITLE}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Dates, the finale venue and the number of finalists are announced by the
                  organisers.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── The path, at a glance ────────────────────────────────────── */}
        <Reveal>
          <div className="mt-12 sm:mt-14">
            <div className="flex items-center gap-3">
              <TechLabel>The path</TechLabel>
              <span className="h-px flex-1 bg-white/[0.09]" aria-hidden="true" />
              <CoordNote className="hidden sm:block">MTT / Progression</CoordNote>
            </div>

            <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
              {FLOW_CHAIN.map((node, index) => (
                <li key={node.key} className="flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="font-mono text-[11px] text-flare-500/60">
                      →
                    </span>
                  )}
                  <span
                    className={
                      node.key === "champion"
                        ? "border border-flare-500/50 bg-flare-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-flare-200"
                        : node.subtle
                          ? "border border-dashed border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash"
                          : "border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80"
                    }
                  >
                    {node.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* ── Stage 01 · College qualifying rounds ─────────────────────── */}
        <Reveal>
          <div className="mt-14 sm:mt-16">
            <StageHeading
              index={STAGE_COLLEGE.index}
              eyebrow={STAGE_COLLEGE.eyebrow}
              name={STAGE_COLLEGE.name}
              context={STAGE_COLLEGE.context}
            />

            <Surface className="relative mt-6 overflow-hidden p-5 sm:p-8">
              <NetworkLattice
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 top-2 h-40 w-64 text-white/[0.06]"
              />
              <CandleTicker
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-2 h-16 w-40 text-flare-500/15 sm:h-20 sm:w-52"
              />

              <div className="relative">
                <p className="max-w-3xl text-sm leading-relaxed text-ash sm:text-[15px]">
                  {STAGE_COLLEGE.detail}
                </p>

                <ol className="mt-8">
                  <RoundRow round={ROUND_NEWS} tone="cool" last={false} />
                  <GateRow
                    label={ROUND_NEWS.advance.label}
                    detail={ROUND_NEWS.advance.detail}
                  />
                  <RoundRow round={ROUND_SIMULATION} tone="warm" last={false} />
                  <GateRow
                    label={ROUND_SIMULATION.advance.label}
                    detail={ROUND_SIMULATION.advance.detail}
                    accent
                    last
                  />
                </ol>
              </div>
            </Surface>
          </div>
        </Reveal>

        {/* ── Stage transition ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center py-8 sm:py-10" aria-hidden="true">
          <span className="h-9 w-px bg-gradient-to-b from-white/10 to-flare-500/60" />
          <span className="my-1.5 grid h-8 w-8 rotate-45 place-items-center border border-flare-500/50 bg-arena-900">
            <span className="h-1.5 w-1.5 bg-flare-400" />
          </span>
          <span className="h-9 w-px bg-gradient-to-b from-flare-500/60 to-flare-500/20" />
        </div>

        {/* ── Stage 02 · Grand Finale ──────────────────────────────────── */}
        <Reveal>
          <div>
            <StageHeading
              index={STAGE_FINALE.index}
              eyebrow={STAGE_FINALE.eyebrow}
              name="The Grand Finale"
              context={STAGE_FINALE.context}
              accent
            />

            <Surface tone="flare" marks className="relative mt-6 overflow-hidden p-6 sm:p-9">
              <ChampionEmblem
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 text-flare-500/15"
              />
              <PodiumSilhouette
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-flare-500/15"
              />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="border border-flare-500/40 bg-flare-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-flare-300">
                    Grand Finale
                  </span>
                  <span className="mtt-coord">Stage 02 of 02</span>
                </div>

                <h4 className="mt-5 max-w-2xl font-display text-[1.75rem] font-semibold uppercase leading-[1.02] tracking-tightest text-bone sm:text-4xl lg:text-[2.6rem]">
                  The Mumbai Trading
                  <br />
                  Championship
                </h4>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash sm:text-[15px]">
                  {FINALE_DETAIL}
                </p>

                <dl className="mt-8 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-6">
                  {[
                    { label: "Who competes", value: "College qualifiers from across Mumbai" },
                    { label: "Where", value: "An external venue, announced by the organisers" },
                    { label: "At stake", value: "The MTT title" },
                  ].map((row) => (
                    <div key={row.label}>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-bone/85">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <LaurelCrest
                    aria-hidden="true"
                    className="h-9 w-14 shrink-0 text-flare-500/80 sm:h-10 sm:w-16"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-bone">
                      {CHAMPION_TITLE}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      One title. Decided on the final trading floor.
                    </p>
                  </div>
                  <span className="hidden h-px flex-1 bg-white/10 sm:block" aria-hidden="true" />
                  <span className="mtt-coord hidden sm:block">MTT / Finale</span>
                </div>
              </div>
            </Surface>
          </div>
        </Reveal>

        {/* ── Footnote ─────────────────────────────────────────────────── */}
        <Reveal>
          <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-flare-500/60" aria-hidden="true" />
              <TechLabel>Note</TechLabel>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-ash">
              Round rules, shortlisting criteria, dates and the finale venue are published by{" "}
              {config.organizer} as they are confirmed. Trading involves risk — the tournament is
              an educational competition, not investment advice, and it does not involve real
              client capital.
            </p>
            <CoordNote className="sm:ml-auto sm:pt-1">MTT / Structure 01—02</CoordNote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Stage heading ───────────────────────────────────────────────────── */

function StageHeading({
  index,
  eyebrow,
  name,
  context,
  accent = false,
}: {
  index: string;
  eyebrow: string;
  name: string;
  context: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="flex items-center gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className={`mtt-figure font-display text-4xl font-semibold sm:text-5xl ${
            accent ? "text-flare-400" : "text-bone/25"
          }`}
        >
          {index}
        </span>
        <div>
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.3em] ${
              accent ? "text-flare-300" : "text-flare-300/80"
            }`}
          >
            {eyebrow}
          </span>
          <h3
            className={`mt-2 font-display font-semibold uppercase leading-tight tracking-tight ${
              accent ? "text-xl text-bone sm:text-2xl" : "text-lg text-bone sm:text-xl"
            }`}
          >
            {name}
          </h3>
        </div>
      </div>
      <span className="border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
        {context}
      </span>
    </div>
  );
}

/* ── A round on the rail ─────────────────────────────────────────────── */

function RoundRow({
  round,
  tone,
  last,
}: {
  round: FlowRound;
  tone: "cool" | "warm";
  last: boolean;
}) {
  const warm = tone === "warm";
  return (
    <li
      data-flow-round={round.key}
      className="grid grid-cols-[2.25rem_1fr] gap-x-4 sm:grid-cols-[3.25rem_1fr] sm:gap-x-6"
    >
      <div className="relative flex justify-center">
        {!last && (
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-9 -bottom-1 w-px -translate-x-1/2 ${
              warm
                ? "bg-gradient-to-b from-flare-500/60 to-flare-500/20"
                : "bg-gradient-to-b from-white/25 to-white/10"
            }`}
          />
        )}
        <span
          aria-hidden="true"
          className={`mtt-figure mt-0.5 grid h-9 w-9 place-items-center border font-mono text-[11px] ${
            warm
              ? "border-flare-500/60 bg-flare-500/12 text-flare-300"
              : "border-white/20 bg-white/[0.05] text-bone/70"
          }`}
        >
          {round.index}
        </span>
      </div>

      <div className="min-w-0 pb-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
              warm ? "text-flare-300" : "text-ash"
            }`}
          >
            {round.label}
          </span>
          <span className="h-px w-5 bg-white/15" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
            {round.name}
          </span>
        </div>

        <h4 className="mt-3 max-w-2xl font-display text-lg font-semibold leading-snug tracking-tight text-bone sm:text-xl">
          {round.headline}
        </h4>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ash">{round.detail}</p>

        <ul className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-3">
          {round.tests.map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2 border-l pl-3 text-xs leading-relaxed ${
                warm ? "border-flare-500/40 text-bone/75" : "border-white/15 text-ash"
              }`}
            >
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-flare-500/70" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* ── The gate between two rounds ─────────────────────────────────────── */

function GateRow({
  label,
  detail,
  accent = false,
  last = false,
}: {
  label: string;
  detail: string;
  accent?: boolean;
  last?: boolean;
}) {
  return (
    <li
      data-flow-gate={accent ? "qualifiers" : "shortlisting"}
      className="grid grid-cols-[2.25rem_1fr] gap-x-4 sm:grid-cols-[3.25rem_1fr] sm:gap-x-6"
    >
      <div className="relative flex justify-center">
        {!last && (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -bottom-1 w-px -translate-x-1/2 bg-white/10"
          />
        )}
        <span
          aria-hidden="true"
          className={`mt-4 h-2.5 w-2.5 rotate-45 border ${
            accent
              ? "border-flare-400 bg-flare-500"
              : "border-dashed border-white/35 bg-arena-900"
          }`}
        />
      </div>

      <div className="min-w-0 pb-5">
        <div
          className={`flex flex-col gap-2 border-y border-dashed px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
            accent
              ? "border-flare-500/35 bg-flare-500/[0.05]"
              : "border-white/12 bg-white/[0.02]"
          }`}
        >
          <span className="flex shrink-0 items-center gap-2.5">
            <span aria-hidden="true" className="font-mono text-[11px] text-flare-400">
              ↓
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.24em] ${
                accent ? "text-flare-200" : "text-flare-300/90"
              }`}
            >
              {label}
            </span>
          </span>
          <p className="text-xs leading-relaxed text-ash sm:text-right">{detail}</p>
        </div>
      </div>
    </li>
  );
}
