import Link from "next/link";

import { formatDate, type TournamentConfig } from "@/lib/tournament";

/** First viewport for the standalone MTT campaign: cinematic poster, clear facts, decisive entry. */
export function ArenaHero({ config }: { config: TournamentConfig }) {
  return (
    <section className="mtt-hero relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/mtt-campaign-art.webp" alt="" width={1264} height={848} loading="eager" decoding="async" className="mtt-hero-art" aria-hidden="true" />
      <div className="mtt-hero-shade" aria-hidden="true" />
      <div className="mtt-hero-graticule" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(850px,calc(100svh-80px))] max-w-[1440px] items-end gap-12 px-5 pb-14 pt-20 sm:px-8 sm:pb-20 lg:grid-cols-[1fr_.72fr] lg:items-center lg:px-12 lg:pb-24">
        <div className="relative z-10 max-w-3xl">
          <p className="mtt-eyebrow mtt-hero-kicker"><span className="mtt-live-mark" />{config.short_name} / Mumbai Trading Tournament</p>
          <p className="mt-8 max-w-xl font-mono text-[10px] uppercase tracking-[.26em] text-white/56">A financial strategy competition · Organised by {config.organizer}</p>
          <h1 className="mtt-hero-title mt-4">{config.hero_headline.split(" ").slice(0, -1).join(" ")}<br /><em>{config.hero_headline.split(" ").at(-1)}</em></h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{config.hero_subhead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/tournament/register" className="mtt-primary-action">Enter the competition <span aria-hidden="true">↗</span></Link>
            <Link href="#competition" className="mtt-secondary-action">Explore the format <span aria-hidden="true">↓</span></Link>
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[.2em] text-white/42">{config.name}</p>
        </div>
        <div className="mtt-hero-aside relative z-10 hidden lg:block">
          <p className="mtt-hero-aside-number">M / 01</p>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/62">{config.participation_type} participation<br />{config.qualifying_format}</p>
          <span className="mtt-hero-aside-rule" />
          <p className="font-mono text-[9px] uppercase tracking-[.24em] text-orange-100/70">Mumbai · {config.location_context || "Details to be announced"}</p>
        </div>
      </div>
      <div className="mtt-hero-footer mx-auto grid max-w-[1440px] gap-0 border-t border-white/15 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
        <Fact label="Participation" value={config.participation_type} />
        <Fact label="Competition format" value={config.competition_format || config.qualifying_format} />
        <Fact label="Event date" value={formatDate(config.event_starts_at) ?? "To be announced"} />
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return <div className="mtt-hero-fact"><span>{label}</span><strong>{value}</strong></div>;
}
