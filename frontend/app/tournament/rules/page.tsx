import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/Reveal";
import { Markdown } from "@/components/Markdown";
import { SectionHeader } from "@/components/tournament/ui";
import { apiGet } from "@/lib/api";
import { DEFAULT_TOURNAMENT_CONFIG, PRIZE_TBA, TOURNAMENT_NAME, type TournamentConfig } from "@/lib/tournament";
import {
  FINALE_NAME,
  QUALIFYING_ROUND_INFO,
  ROUND_NEWS,
  ROUND_SIMULATION,
} from "@/lib/tournamentFlow";

export const metadata: Metadata = {
  title: "Rules & regulations",
  description: `Rules, eligibility and competition regulations for ${TOURNAMENT_NAME}.`,
};

export const revalidate = 120;

const CONFIRMED_RULES = [
  {
    title: "Individual participation",
    body: "Every participant enters and competes individually. There are no teams to form, no invitations to send and no team management.",
  },
  {
    title: "College selection from the onboarded list",
    body: "Each participant selects one college from the list onboarded by the organisers. Free-text college names are not accepted, so every entry is attributable to a verified campus.",
  },
  {
    title: "College qualifying rounds — two rounds, in order",
    body: `The college rounds take place at participating colleges. Each college runs two consecutive rounds: ${ROUND_NEWS.label} is ${ROUND_NEWS.name}, where students evaluate market-related news and make trading decisions on it; ${ROUND_SIMULATION.label} is ${ROUND_SIMULATION.name}, where shortlisted students compete in a simulated trading environment. Only students shortlisted from Round 1 advance to Round 2.`,
  },
  {
    title: "Qualification for the Grand Finale",
    body: `${ROUND_SIMULATION.advance.detail} ${FINALE_NAME} is the final competitive stage and takes place at an external venue, where the best qualifying traders from across Mumbai compete for the MTT title.`,
  },
  {
    title: "Prize pool",
    body: `The prize pool is ${PRIZE_TBA}. The previously announced amounts and their distribution have been withdrawn from public display and will be republished once the organisers confirm the final figures. No amount, estimate or reward is implied in the meantime.`,
  },
  {
    title: "One entry per participant",
    body: "Duplicate registrations for the same email address are prevented by the platform. If you need to correct a detail, edit your entry from your dashboard while it is under review.",
  },
  {
    title: "Registration is not a confirmed slot",
    body: "Submitting an entry records your intent and details. Depending on the configured review process, entries are reviewed before they are approved.",
  },
  {
    title: "Educational competition",
    body: "The tournament is an educational competition. It is not investment advice and does not involve real client capital or any payment during registration.",
  },
];

export default async function RulesPage() {
  const config = await apiGet<TournamentConfig>("/api/v1/tournament", DEFAULT_TOURNAMENT_CONFIG);

  return (
    <div className="arena-surface arena-grain relative py-14 sm:py-20">
      <div className="arena-technical pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/tournament"
            className="arena-focus rounded font-mono text-[10px] uppercase tracking-[0.24em] text-ash transition hover:text-bone"
          >
            ← Back to the tournament
          </Link>
        </nav>

        <Reveal>
          <SectionHeader
            eyebrow="Rules & regulations"
            title={
              <>
                How the
                <br />
                tournament is run.
              </>
            }
            description="These are the confirmed rules. The competition runs in two stages: two consecutive college rounds, then the Grand Finale. Anything the organisers have not published yet — the prize pool, scoring, round durations, shortlisting quotas, dates and the finale venue — is marked as to be announced rather than invented."
          />
        </Reveal>

        {config.rules_md && (
          <Reveal delay={60}>
            <div className="arena-panel arena-panel-sm mt-12 p-6 sm:p-8">
              <Markdown source={config.rules_md} />
            </div>
          </Reveal>
        )}

        <ol className="mt-12 space-y-px">
          {CONFIRMED_RULES.map((rule, index) => (
            <li key={rule.title} className="timeline-node">
              <div className="grid gap-3 border-t border-white/8 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-8">
                <span className="font-mono text-xs tracking-[0.24em] text-flare-500/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold text-bone">{rule.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{rule.body}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="border-t border-white/8" />
        </ol>

        <Reveal delay={80}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <FactCard label="Eligibility" value={config.eligibility} />
            <FactCard
              label="College qualifying rounds"
              value={config.qualifying_round_info ?? QUALIFYING_ROUND_INFO}
            />
            <FactCard label="Competition format" value={config.competition_format} />
            <FactCard label="Grand Finale" value={config.final_round_info} />
            <FactCard label="Finale venue" value={config.venue} />
            <FactCard label="Prize pool" value={PRIZE_TBA} />
          </div>
        </Reveal>

        <p className="mt-10 text-xs leading-relaxed text-ash/80">
          Rules may be updated by the organisers; every update is announced and the current version
          always lives on this page. Questions?{" "}
          <Link href="/contact" className="arena-focus rounded text-flare-300 underline underline-offset-4">
            Contact Quant Relic
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function FactCard({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="arena-panel arena-panel-sm p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ash">{label}</p>
      <p
        className={`mt-3 text-sm leading-relaxed ${
          value ? "text-bone" : "font-mono text-[11px] uppercase tracking-[0.2em] text-ash/60"
        }`}
      >
        {value ?? "To be announced"}
      </p>
    </div>
  );
}
