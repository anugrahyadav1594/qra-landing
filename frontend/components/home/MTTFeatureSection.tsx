import Link from "next/link";

import type { TournamentConfig } from "@/lib/tournament";
import { Reveal } from "@/components/Reveal";

export function MTTFeatureSection({ config }: { config: TournamentConfig }) {
  return (
    <section id="mtt" className="mtt-feature relative isolate overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <Reveal>
          <div className="mtt-feature-heading">
            <p className="mtt-eyebrow"><span>01</span> / The flagship initiative</p>
            <h2 className="mtt-feature-title">A city.<br /><em>A market.</em><br />One arena.</h2>
            <p className="mtt-feature-intro">The Mumbai Trading Tournament brings market strategy into a live competitive experience, organised by Quantrelic Analytics.</p>
          </div>
        </Reveal>
        <div className="mtt-feature-grid mt-16 lg:mt-20">
          <Reveal delay={70}>
            <figure className="mtt-feature-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/mtt-campaign-art.webp" alt="Angular championship stage illuminated in amber light" width={1264} height={848} loading="lazy" decoding="async" className="mtt-feature-img" />
              <figcaption><span>MTT / 01</span><span>Presented by Quantrelic Analytics</span></figcaption>
            </figure>
          </Reveal>
          <Reveal delay={130}>
            <div className="mtt-feature-copy">
              <p className="mtt-eyebrow">Competition, not spectacle alone</p>
              <p className="mtt-feature-statement">Think clearly under pressure. Read the market. Make your move.</p>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/58">A structured tournament journey for individual participants, beginning with college-level qualifying rounds and progressing to a Grand Finale. The dedicated MTT experience carries the complete competition information and entry flow.</p>
              <dl className="mtt-fact-list">
                <div><dt>Participation</dt><dd>{config.participation_type}</dd></div>
                <div><dt>Qualifying format</dt><dd>{config.qualifying_format}</dd></div>
                <div><dt>Location</dt><dd>{config.location_context || "To be announced"}</dd></div>
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href="/tournament" className="mtt-link-button">Discover the tournament <span aria-hidden="true">↗</span></Link>
                <Link href="/tournament/register" className="mtt-quiet-link">Registration details</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
